class RicceCore:
    def __init__(self):
        self.name = "RICCE Genesis"
        self.version = "0.3.0"
        self.modules = []

    def register(self, module):
        if module not in self.modules:
            self.modules.append(module)

    def status(self):
        return {
            "system": self.name,
            "version": self.version,
            "status": "online",
            "modules": self.modules,
        }


core = RicceCore()
core.register("CORE")
core.register("EMBRYO-0001")