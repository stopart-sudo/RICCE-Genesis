from memory.memory import Memory

memory = Memory()

print("=== Teste do módulo MEMORY ===\n")

memory.clear()

memory.save("utilizador", "Rui")
memory.save("projeto", "RICCE Genesis")
memory.save("versao", "0.5.0")

print("Utilizador:", memory.load("utilizador"))
print("Projeto:", memory.load("projeto"))

print("\nExiste 'utilizador'?", memory.exists("utilizador"))
print("Existe 'inexistente'?", memory.exists("inexistente"))

print("\nConteúdo completo:")
print(memory.list())

memory.delete("versao")

print("\nApós remover 'versao':")
print(memory.list())