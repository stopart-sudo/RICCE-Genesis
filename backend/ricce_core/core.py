class RicceModule:
    def __init__(self, name, status="online"):
        self.name = name
        self.status = status

    def to_dict(self):
        return {
            "name": self.name,
            "status": self.status
        }


class RicceCore:

    def __init__(self):
        self.name = "RICCE Genesis"
        self.version = "0.4.0"
        self.status_system = "online"

        self.modules = []

    def register(self, name, status="online"):

        self.modules.append(
            RicceModule(name, status)
        )

    def status(self):

        return {
            "system": self.name,
            "version": self.version,
            "status": self.status_system,
            "modules": [
                module.to_dict()
                for module in self.modules
            ]
        }


core = RicceCore()

core.register("CORE", "online")
core.register("EMBRYO-0001", "online")
core.register("CHRONOS", "development")
core.register("NOVA", "development")