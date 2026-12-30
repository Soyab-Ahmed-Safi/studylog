import unittest
from unittest.mock import patch
import security as sec


class Setup(unittest.TestCase):
    @patch('security.api')
    def test_monitoring(self, api):
        api.side_effect = [{}, {'name': 'channel'}, {}, *[{'name': 'test'}]*3]
        sec.alerts('admin@example.com', True)
        policies = [call.args[1] for call in api.call_args_list[3:]]
        self.assertEqual(len(policies), 3)
        for policy, limit in zip(policies, [40000, 16000, 16000]):
            condition = policy['conditions'][0]['conditionThreshold']
            self.assertEqual(condition['thresholdValue'], limit-1)
            self.assertEqual(condition['aggregations'][0]['alignmentPeriod'], '86400s')
            self.assertEqual(policy['notificationChannels'], ['channel'])

    @patch('security.api')
    def test_key(self, api):
        name = f'projects/{sec.NUMBER}/locations/global/keys/test'
        rules = dict(browserKeyRestrictions=dict(allowedReferrers=sec.REFS), apiTargets=sec.TARGETS)
        api.side_effect = [{'name': name}, {'etag': 'v1'}, {'done': True}, {'restrictions': rules}]
        sec.restrict(True)
        self.assertEqual(api.call_args_list[2].args[1], dict(name=name, etag='v1', restrictions=rules))
        api.side_effect = [{'name': name}, {'restrictions': rules}]
        sec.restrict(True)
        self.assertEqual(api.call_count, 6)
        api.side_effect = [{'name': name}, {'restrictions': {'apiTargets': sec.TARGETS[:1]}}]
        with self.assertRaises(SystemExit):
            sec.restrict(True)
        api.side_effect = [{'name': 'projects/other/locations/global/keys/test'}]
        with self.assertRaises(SystemExit):
            sec.restrict(True)


if __name__ == '__main__':
    unittest.main()
