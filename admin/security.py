"""Configure Studylog from an authenticated Google Cloud CLI. Dry run by default."""
import argparse
import json
import re
import subprocess
import time
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

PROJECT = 'studylog-cybersecurity'
NUMBER = '869556140574'
MON = f'https://monitoring.googleapis.com/v3/projects/{PROJECT}'
KEYS = 'https://apikeys.googleapis.com/v2/'
REFS = ['https://soyab-ahmed-safi.github.io/*',
        'https://studylog-cybersecurity.firebaseapp.com/*']
SERVICES = ['identitytoolkit', 'securetoken', 'firestore', 'firebaseappcheck',
            'firebase', 'logging']
TARGETS = [{'service': s + '.googleapis.com'} for s in SERVICES]


def api(url, body=None, method=None):
    token = subprocess.check_output(['gcloud', 'auth', 'print-access-token'], text=True).strip()
    req = Request(url, None if body is None else json.dumps(body).encode(),
                  {'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json',
                   'x-goog-user-project': PROJECT}, method=method)
    try:
        with urlopen(req, timeout=40) as response:
            return json.load(response)
    except HTTPError as error:
        reason = json.load(error).get('error', {}).get('status', 'unknown')
        raise SystemExit(f'{req.host} returned {error.code} {reason}. Check permissions and API enablement.')


def resources(kind):
    url = MON + '/' + kind
    page = api(url)
    if page.get('nextPageToken'):
        raise SystemExit('Multiple pages returned. Review existing resources before continuing.')
    return page.get(kind, [])


def policy(op, threshold, channel):
    name = f'Studylog Firestore {op}s in 24h'
    metric = f'firestore.googleapis.com/document/{op}_count'
    return dict(displayName=name, enabled=True, combiner='OR', notificationChannels=[channel],
                conditions=[dict(displayName=name, conditionThreshold=dict(
                    filter=f'resource.type="firestore_instance" AND metric.type="{metric}"',
                    comparison='COMPARISON_GT', thresholdValue=threshold-1, duration='0s',
                    aggregations=[dict(alignmentPeriod='86400s', perSeriesAligner='ALIGN_SUM',
                                       crossSeriesReducer='REDUCE_SUM')]))])


def alerts(email, apply):
    channels = [c for c in resources('notificationChannels') if c['type'] == 'email'
                and c['labels'].get('email_address', '').lower() == email.lower()]
    if not channels and apply:
        channels.append(api(MON + '/notificationChannels', dict(
            type='email', displayName='Studylog quota email', labels={'email_address': email})))
    if channels and (not channels[0].get('enabled', True) or
                     channels[0].get('verificationStatus') == 'UNVERIFIED'):
        raise SystemExit('Enable and verify the email channel in Monitoring first.')
    channel = channels[0]['name'] if channels else 'pending'
    existing = resources('alertPolicies')
    for op, threshold in [('read', 40000), ('write', 16000), ('delete', 16000)]:
        data = policy(op, threshold, channel)
        name = data['displayName']
        found = [p for p in existing if p['displayName'] == name]
        if found:
            old = found[0]
            if (not old.get('enabled') or channel not in old.get('notificationChannels', [])
                    or old['conditions'][0]['conditionThreshold'].get('thresholdValue') != threshold-1):
                raise SystemExit('Review existing policy: ' + name)
            print('Existing policy, inspect in Monitoring:', name)
        elif apply:
            print('Created', api(MON + '/alertPolicies', data)['name'], name)
        else:
            print('Would create', name, threshold)


def restrict(apply):
    config = (Path(__file__).resolve().parents[1] / 'docs/config.js').read_text()
    key = re.search(r'apiKey:\s*"([\w-]+)"', config).group(1)
    name = api(KEYS + 'keys:lookupKey?keyString=' + key)['name']
    if not re.fullmatch(f'projects/{NUMBER}/locations/global/keys/[A-Za-z0-9_-]+', name):
        raise SystemExit('Project mismatch')
    current = api(KEYS + name)
    old = current.get('restrictions', {})
    desired = dict(browserKeyRestrictions=dict(allowedReferrers=REFS), apiTargets=TARGETS)
    if set(old) - set(desired) or ('browserKeyRestrictions' in old and
            set(old['browserKeyRestrictions'].get('allowedReferrers', [])) != set(REFS)):
        raise SystemExit('Review existing application restrictions before replacing them.')
    allowed = old.get('apiTargets', [])
    if allowed and any(t not in allowed for t in TARGETS):
        raise SystemExit('Existing API targets differ. Refusing to broaden permissions.')
    if old.get('browserKeyRestrictions') and len(allowed) == len(TARGETS):
        print('Restrictions already match')
        return
    if not apply:
        print('Would restrict', name, desired)
        return
    operation = api(KEYS + name + '?updateMask=restrictions',
                    dict(name=name, etag=current['etag'], restrictions=desired), 'PATCH')
    for _ in range(60):
        if operation.get('done'):
            if 'error' in operation:
                raise SystemExit('Key update failed. Check Cloud operations.')
            saved = api(KEYS + name)['restrictions']
            if (set(saved['browserKeyRestrictions']['allowedReferrers']) != set(REFS)
                    or sorted(saved['apiTargets'], key=lambda t: t['service']) !=
                    sorted(TARGETS, key=lambda t: t['service'])):
                raise SystemExit('Verify restrictions in Cloud Console')
            print('Verified browser and API restrictions.')
            return
        time.sleep(2)
        operation = api(KEYS + operation['name'])
    raise SystemExit('Operation still pending. Check Cloud Console.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--apply', action='store_true')
    args = parser.parse_args()
    address = input('Monitoring email address: ').strip()
    if not re.fullmatch(r'[^@\s]+@[^@\s]+\.[^@\s]+', address):
        raise SystemExit('Invalid address')
    failed = False
    for task in [lambda: alerts(address, args.apply), lambda: restrict(args.apply)]:
        try:
            task()
        except SystemExit as error:
            print(error)
            failed = True
    if failed:
        raise SystemExit(1)
