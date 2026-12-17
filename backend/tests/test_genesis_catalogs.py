import unittest

from ricce_core.entities import list_entities
from ricce_core.personalities import PersonalityRegistry


class GenesisCatalogTests(unittest.TestCase):
    def test_twelve_entities_have_unique_ids(self):
        entities = list_entities()
        self.assertEqual(len(entities), 12)
        self.assertEqual(len({item["id"] for item in entities}), 12)

    def test_twelve_personalities_have_unique_ids(self):
        items = PersonalityRegistry().list()
        self.assertEqual(len(items), 12)
        self.assertEqual(len({item["id"] for item in items}), 12)

    def test_personalities_are_independent_archetypes(self):
        registry = PersonalityRegistry()
        self.assertIsNotNone(registry.get("PER-004"))
        self.assertEqual(registry.get("PER-004").name, "O Guardião da Verdade")
        self.assertIsNone(registry.get("ENT-004"))


if __name__ == "__main__":
    unittest.main()
