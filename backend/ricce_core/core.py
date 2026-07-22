from memory.memory import Memory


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
        self.version = "0.5.0"
        self.status_system = "online"

        self.modules = []

        # Memória global do RICCE
        self.memory = Memory()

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
core.register("MEMORY", "online")
core.register("EMBRYO", "development")
core.register("CHRONOS", "development")
core.register("MESSAGING", "development")
core.register("NOVA", "development")