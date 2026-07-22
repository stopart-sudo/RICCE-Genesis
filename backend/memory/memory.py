import json
from pathlib import Path


class Memory:
    def __init__(self, filename="database.json"):
        self.database = Path(__file__).parent / filename

        if not self.database.exists():
            self._write({})

    def _read(self):
        try:
            with open(self.database, "r", encoding="utf-8") as file:
                return json.load(file)
        except (json.JSONDecodeError, FileNotFoundError):
            self._write({})
            return {}

    def _write(self, data):
        with open(self.database, "w", encoding="utf-8") as file:
            json.dump(
                data,
                file,
                indent=4,
                ensure_ascii=False
            )

    def save(self, key, value):
        data = self._read()
        data[key] = value
        self._write(data)

    def load(self, key, default=None):
        data = self._read()
        return data.get(key, default)

    def exists(self, key):
        data = self._read()
        return key in data

    def delete(self, key):
        data = self._read()

        if key in data:
            del data[key]
            self._write(data)

    def list(self):
        return self._read()

    def clear(self):
        self._write({})