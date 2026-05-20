# Chat e Jogo da Velha em Java

Projeto feito em aula de redes, com um cliente de chat e um jogo da velha em rede, ambos com interface gráfica em Swing.

---

## Arquivos

| Arquivo | Descrição |
|---|---|
| `ClienteJogoDaVelha.java` | Cliente de chat com threads |
| `ServidorJogoDaVelha1Pessoa.java` | Servidor com a lógica do jogo e opção de apenas 1 player |
| `ServidorJogoDaVelhaIA.java` | Servidor com a lógica do jogo permitindo uma IA caso jogue com 1 player |

---

## Como rodar

**Compilar:**
```bash
javac NomeDoArquivo.java
```

**Executar:**
```bash
java NomeDoArquivo
```

### Chat
1. Rode o `ClienteChat`
2. Digite o IP e a porta do servidor na janela que abrir

### Jogo da Velha
1. Rode o `ServidorJogoDaVelha` primeiro e escolha o modo de jogo
2. Rode o `ClienteJogoDaVelha` em cada máquina
3. Digite o IP e a porta do servidor

---

## Modos de jogo

- **2 Jogadores** — dois clientes conectam e jogam entre si
- **1 Jogador vs IA** — o servidor controla o O automaticamente
- **1 Jogador (dois turnos)** — um cliente controla X e O

---

## Requisitos

- Java 8 ou superior
- As duas máquinas na mesma rede

---

## Posições do tabuleiro

```
0 | 1 | 2
---------
3 | 4 | 5
---------
6 | 7 | 8
```

---

## Problemas comuns

| Problema | Solução |
|---|---|
| `Connection refused` | Verifique se o servidor está rodando e a porta está aberta no firewall |
| Porta ocupada | Troque a porta — use uma entre 5001 e 49151 |
| Ping responde mas não conecta | Libere a porta no firewall |

**Windows:**
```
netsh advfirewall firewall add rule name="Jogo" dir=in action=allow protocol=TCP localport=8080
```

**Linux:**
```bash
sudo ufw allow 8080/tcp
```
