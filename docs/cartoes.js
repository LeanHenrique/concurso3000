// Cartões prontos por assunto. Só acrescente no fim de cada lista: a posição identifica o cartão.
const CARTOES={
"portugues/interpretacao-de-texto": [
[
"Qual a diferença entre compreender e interpretar um texto?",
"Compreender é achar o que está escrito (\"segundo o texto\"). Interpretar é concluir a partir do que está escrito (\"infere-se\")."
],
[
"O que é extrapolação em uma alternativa?",
"Afirmar algo que o texto não autoriza, mesmo que seja verdade no mundo real. É um erro clássico de prova."
],
[
"Pressuposto e subentendido: qual a diferença?",
"O pressuposto está marcado na frase (\"parou de fumar\" pressupõe que fumava). O subentendido é só insinuado e depende do contexto."
]
],
"portugues/reescrita-de-frases": [
[
"O que verificar em uma questão de reescrita?",
"Duas coisas: se a nova frase está gramaticalmente correta e se mantém o sentido original."
],
[
"Trocar \"embora\" por \"apesar de\" exige mudar o quê?",
"O verbo. \"Embora estivesse cansado\" vira \"apesar de estar cansado\": sai o subjuntivo, entra o infinitivo."
],
[
"Tirar as vírgulas de \"Os alunos, que estudaram, passaram\" muda o sentido?",
"Sim. Com vírgulas, todos estudaram (explicativa). Sem vírgulas, só passaram os que estudaram (restritiva)."
]
],
"portugues/classes-de-palavras": [
[
"Como saber se o \"que\" é pronome relativo ou conjunção integrante?",
"Se dá para trocar por \"o qual\", é pronome relativo. Se a oração toda pode virar \"isso\", é conjunção integrante."
],
[
"\"Bastante\" varia em número?",
"Como adjetivo ou pronome, sim: \"bastantes livros\". Como advérbio, não: \"estudaram bastante\". Teste: troque por \"muito/muitos\"."
],
[
"\"Mal\" ou \"mau\"?",
"Mal é o contrário de bem. Mau é o contrário de bom."
]
],
"portugues/concordancia-verbal-e-nominal": [
[
"\"Haver\" no sentido de existir vai para o plural?",
"Não, é impessoal: \"havia vagas\", \"deve haver vagas\". Já \"existir\" concorda: \"existiam vagas\", \"devem existir vagas\"."
],
[
"\"Vende-se casas\" ou \"vendem-se casas\"?",
"\"Vendem-se casas\". O \"se\" é apassivador e \"casas\" é o sujeito. Já em \"precisa-se de técnicos\" o verbo fica no singular."
],
[
"\"Segue anexo os documentos\": qual o erro?",
"O verbo e \"anexo\" concordam com \"documentos\": \"Seguem anexos os documentos\". A expressão \"em anexo\" não varia."
]
],
"portugues/regencia-e-crase": [
[
"Quais as regências de \"assistir\"?",
"No sentido de ver, pede \"a\": \"assisti ao filme\". No sentido de ajudar, a gramática aceita sem preposição: \"o médico assiste o paciente\"."
],
[
"Em quais casos a crase é proibida?",
"Antes de palavra masculina, de verbo e da maioria dos pronomes, e entre palavras repetidas (\"cara a cara\")."
],
[
"Em quais casos a crase é facultativa?",
"Antes de nome próprio feminino, de pronome possessivo feminino no singular e depois de \"até\"."
]
],
"portugues/pontuacao": [
[
"Onde a vírgula nunca pode entrar?",
"Entre o sujeito e o verbo e entre o verbo e seu complemento, na ordem direta. Uma intercalação entre duas vírgulas é permitida."
],
[
"Quando usar vírgula antes do \"e\"?",
"Quando os sujeitos são diferentes, quando o \"e\" se repete ou quando ele tem sentido de oposição."
],
[
"Quando se usa vírgula em adjunto adverbial deslocado?",
"É recomendada quando ele é longo e vem no início ou no meio da frase. Quando é curto (\"Hoje saí cedo\"), é facultativa."
]
],
"portugues/coesao-e-conectivos": [
[
"\"Porquanto\" e \"conquanto\" indicam o quê?",
"\"Porquanto\" indica causa ou explicação (porque). \"Conquanto\" indica concessão (embora)."
],
[
"Qual o valor de \"pois\" depois do verbo?",
"Conclusivo, igual a \"portanto\": \"Estudou; passará, pois.\" Antes do verbo é explicativo ou causal."
],
[
"Anáfora e catáfora: qual a diferença?",
"A anáfora retoma algo já dito. A catáfora anuncia algo que ainda vem: \"Só quero isto: passar.\""
]
],
"portugues/verbos-tempos-e-modos": [
[
"O que cada modo verbal expressa?",
"Indicativo: certeza. Subjuntivo: dúvida, hipótese ou desejo. Imperativo: ordem, pedido ou conselho."
],
[
"\"Se eu ver\" ou \"se eu vir\"?",
"\"Se eu vir\". O futuro do subjuntivo de \"ver\" é \"vir\". O de \"vir\" é \"vier\"."
],
[
"Qual a diferença entre \"estudou\" e \"estudava\"?",
"\"Estudou\" é pretérito perfeito: ação concluída. \"Estudava\" é imperfeito: ação habitual ou em andamento no passado."
]
],
"portugues/colocacao-pronominal": [
[
"O que obriga a próclise?",
"Palavras atrativas antes do verbo: negação, advérbio sem vírgula, pronome relativo, indefinido ou interrogativo e conjunção subordinativa. Ex.: \"Não me disse\"."
],
[
"Quando se usa a mesóclise?",
"Com verbo no futuro do presente ou do pretérito, sem palavra atrativa: \"Dir-se-ia\"."
],
[
"Pode começar frase com pronome oblíquo átono?",
"Na norma-padrão, não: \"Me disseram\" vira \"Disseram-me\"."
]
],
"portugues/redacao-dissertativa-estrutura": [
[
"Qual a estrutura básica da dissertação argumentativa?",
"Introdução com a tese, dois ou três parágrafos de desenvolvimento com um argumento cada e conclusão que retoma a tese."
],
[
"O que compõe um bom parágrafo de desenvolvimento?",
"Tópico frasal com a ideia central, explicação ou prova (dado, exemplo, causa) e fechamento ligado à tese."
],
[
"Qual a diferença entre tema e tese?",
"Tema é o assunto dado pela banca. Tese é a posição que você defende sobre ele."
]
],
"banco-de-dados/sql-select-where-e-order-by": [
[
"Em que ordem lógica o SELECT é processado?",
"FROM, WHERE, GROUP BY, HAVING, SELECT e ORDER BY. Por isso o WHERE não enxerga um apelido criado no SELECT."
],
[
"Como buscar linhas com valor nulo?",
"Com IS NULL. A comparação \"= NULL\" nunca é verdadeira: o resultado é desconhecido."
],
[
"No LIKE, o que fazem % e _ ?",
"% vale por zero ou mais caracteres. _ vale por exatamente um."
]
],
"banco-de-dados/sql-join": [
[
"INNER JOIN e LEFT JOIN: qual a diferença?",
"INNER traz só as linhas com par nas duas tabelas. LEFT traz todas da esquerda e preenche com NULL quando não há par."
],
[
"Quantas linhas gera um CROSS JOIN entre tabelas de 4 e 5 linhas?",
"20. É o produto cartesiano: todas as combinações."
],
[
"Como achar clientes sem pedido usando JOIN?",
"LEFT JOIN de clientes com pedidos e filtro WHERE pedidos.id IS NULL."
]
],
"banco-de-dados/sql-group-by-e-funcoes": [
[
"WHERE e HAVING: qual a diferença?",
"WHERE filtra linhas antes do agrupamento. HAVING filtra grupos depois e aceita funções como COUNT e SUM."
],
[
"COUNT(*) e COUNT(coluna) dão o mesmo resultado?",
"Nem sempre. COUNT(*) conta todas as linhas. COUNT(coluna) ignora os nulos daquela coluna."
],
[
"O que pode aparecer no SELECT junto com GROUP BY?",
"Pelo padrão, as colunas agrupadas e as funções de agregação. Outra coluna solta gera erro na maioria dos bancos."
]
],
"banco-de-dados/sql-subconsultas": [
[
"O que é uma subconsulta correlacionada?",
"A que usa uma coluna da consulta externa. Pela lógica, ela é avaliada para cada linha de fora."
],
[
"Qual a armadilha do NOT IN com nulos?",
"Se a subconsulta devolver algum NULL, o NOT IN não retorna nenhuma linha. O NOT EXISTS evita isso."
],
[
"ANY e ALL: qual a diferença?",
"\"> ANY\" é maior que pelo menos um valor da lista. \"> ALL\" é maior que todos."
]
],
"banco-de-dados/modelo-entidade-relacionamento": [
[
"Como um relacionamento N:N vira tabela?",
"Cria-se uma tabela associativa com as chaves estrangeiras das duas entidades, que juntas costumam formar a chave primária."
],
[
"O que é uma entidade fraca?",
"A que não tem identificador próprio suficiente e depende da entidade forte para ser identificada. Ex.: dependente de um funcionário."
],
[
"Em um relacionamento 1:N, onde fica a chave estrangeira?",
"Na tabela do lado N."
]
],
"banco-de-dados/normalizacao": [
[
"O que exige a 1ª forma normal?",
"Atributos atômicos: sem valores múltiplos nem grupos repetidos na mesma coluna."
],
[
"O que exige a 2ª forma normal?",
"Estar na 1FN e não ter dependência parcial: todo atributo não chave depende da chave primária inteira."
],
[
"O que exige a 3ª forma normal?",
"Estar na 2FN e não ter dependência transitiva: atributo não chave não pode depender de outro atributo não chave."
]
],
"banco-de-dados/transacoes-e-acid": [
[
"O que significa ACID?",
"Atomicidade (tudo ou nada), Consistência (regras respeitadas), Isolamento (uma transação não atrapalha a outra) e Durabilidade (o confirmado não se perde)."
],
[
"Quais os níveis de isolamento, do mais fraco ao mais forte?",
"Read uncommitted, read committed, repeatable read e serializable."
],
[
"Leitura suja, não repetível e fantasma: o que são?",
"Suja: ler dado não confirmado. Não repetível: reler a linha e achar outro valor. Fantasma: repetir a consulta e surgirem linhas novas."
]
],
"banco-de-dados/indices-e-desempenho": [
[
"Qual o custo de criar muitos índices?",
"A leitura pode acelerar, mas INSERT, UPDATE e DELETE ficam mais lentos e há mais uso de disco."
],
[
"Quando usar índice B-tree e quando usar hash?",
"B-tree serve para igualdade, faixa e ordenação. Hash serve só para igualdade."
],
[
"Um índice em (a, b) ajuda em um filtro só por b?",
"Em geral, não. O índice composto é aproveitado a partir da coluna da esquerda."
]
],
"banco-de-dados/pl-sql-procedures-e-triggers": [
[
"Procedure e function: qual a diferença principal?",
"A function devolve um valor e pode ser usada em expressões. A procedure executa ações e devolve dados só por parâmetros OUT."
],
[
"Quais as seções de um bloco PL/SQL?",
"DECLARE (opcional), BEGIN (obrigatória), EXCEPTION (opcional) e END."
],
[
"O que são :NEW e :OLD em uma trigger?",
":NEW é o valor novo e :OLD o anterior, em triggers de linha. No INSERT não há :OLD útil; no DELETE não há :NEW."
]
],
"banco-de-dados/postgresql": [
[
"O que é MVCC no PostgreSQL?",
"Controle de concorrência por múltiplas versões da linha. Quem lê não bloqueia quem escreve, e vice-versa."
],
[
"Para que serve o VACUUM?",
"Recupera o espaço das versões mortas de linhas deixadas por UPDATE e DELETE."
],
[
"Qual o nível de isolamento padrão e a porta padrão do PostgreSQL?",
"Read committed e porta 5432."
]
],
"banco-de-dados/oracle": [
[
"No Oracle, uma string vazia é igual a quê?",
"A NULL. O Oracle trata '' como nulo em VARCHAR2."
],
[
"Para que serve a tabela DUAL?",
"Tem uma linha e uma coluna e serve para consultar expressões: SELECT SYSDATE FROM DUAL."
],
[
"Instância e banco de dados no Oracle: qual a diferença?",
"Instância é a memória (SGA) mais os processos. Banco de dados são os arquivos em disco."
]
],
"banco-de-dados/nosql": [
[
"Quais os quatro tipos clássicos de NoSQL?",
"Chave-valor (Redis), documento (MongoDB), família de colunas (Cassandra) e grafo (Neo4j)."
],
[
"O que diz o teorema CAP?",
"Em um sistema distribuído com falha de rede (partição), é preciso escolher entre consistência e disponibilidade."
],
[
"O que significa BASE?",
"Basicamente disponível, estado flexível e consistência eventual. É o contraponto ao ACID."
]
],
"programacao/java-orientacao-a-objetos": [
[
"Sobrecarga e sobrescrita: qual a diferença?",
"Sobrecarga: mesmo nome com parâmetros diferentes, decidida na compilação. Sobrescrita: a subclasse redefine o método herdado, decidida na execução."
],
[
"Quais os modificadores de acesso do Java, do mais fechado ao mais aberto?",
"private, padrão (só o pacote), protected (pacote e subclasses) e public."
],
[
"Classe abstrata e interface: qual a diferença?",
"A classe abstrata pode ter estado e construtor, e só se herda uma. A interface define um contrato, e uma classe pode implementar várias."
]
],
"programacao/java-colecoes-e-excecoes": [
[
"List, Set e Map: qual a diferença?",
"List mantém ordem e aceita repetidos. Set não aceita repetidos. Map guarda pares chave-valor com chave única."
],
[
"Exceção checked e unchecked: qual a diferença?",
"Checked (ex.: IOException) precisa ser tratada ou declarada. Unchecked (RuntimeException e filhas) não precisa."
],
[
"O bloco finally sempre executa?",
"Quase sempre, com ou sem exceção e até com return no try. Não executa se a JVM encerrar, como em System.exit()."
]
],
"programacao/jpa-e-hibernate": [
[
"JPA e Hibernate são a mesma coisa?",
"Não. JPA é a especificação. Hibernate é uma implementação dela."
],
[
"Quais os estados de uma entidade JPA?",
"Nova (transient), gerenciada (managed), desanexada (detached) e removida (removed)."
],
[
"O que é o problema N+1?",
"Uma consulta traz N registros e mais N consultas buscam os relacionados. Resolve-se com JOIN FETCH, por exemplo."
]
],
"programacao/rest-e-json": [
[
"Quais métodos HTTP são idempotentes?",
"GET, HEAD, PUT, DELETE, OPTIONS e TRACE. POST não é, e PATCH não tem essa garantia."
],
[
"O que indicam os códigos 201, 401, 403 e 404?",
"201: criado. 401: falta autenticação. 403: autenticado, mas sem permissão. 404: não encontrado."
],
[
"Quais tipos de valor o JSON aceita?",
"String, número, booleano, null, objeto e array. Não aceita comentários, e as chaves ficam entre aspas duplas."
]
],
"programacao/javascript": [
[
"== e === : qual a diferença?",
"== converte os tipos antes de comparar. === compara valor e tipo: '1' == 1 é verdadeiro e '1' === 1 é falso."
],
[
"var, let e const: qual a diferença?",
"var tem escopo de função. let e const têm escopo de bloco. const não pode ser reatribuída, mas o objeto dela pode mudar por dentro."
],
[
"O que é uma Promise e quais seus estados?",
"Um valor que chegará depois. Estados: pendente, cumprida (fulfilled) ou rejeitada (rejected)."
]
],
"programacao/typescript": [
[
"O navegador executa TypeScript direto?",
"Em regra, não. O código é transpilado para JavaScript, e os tipos somem na execução."
],
[
"any e unknown: qual a diferença?",
"any desliga a checagem de tipos. unknown aceita qualquer valor, mas obriga a verificar o tipo antes de usar."
],
[
"O que faz o \"?\" em uma propriedade de interface?",
"Torna a propriedade opcional: { nome: string; idade?: number }."
]
],
"programacao/html-e-css": [
[
"Qual a ordem do box model, de dentro para fora?",
"Conteúdo, padding, border e margin."
],
[
"Qual a ordem de especificidade no CSS?",
"Estilo inline, depois id, depois classe/atributo/pseudoclasse, depois elemento. O !important passa na frente das regras normais."
],
[
"position relative, absolute e fixed: qual a diferença?",
"relative desloca a partir do próprio lugar. absolute se posiciona pelo ancestral posicionado. fixed se prende à janela."
]
],
"programacao/angular": [
[
"Quais os tipos de ligação de dados (binding) no Angular?",
"{{ }} mostra valor, [prop] envia para a tela, (evento) recebe da tela e [(ngModel)] faz os dois sentidos."
],
[
"Para que serve um service no Angular?",
"Concentra lógica e dados compartilhados. Chega aos componentes por injeção de dependência."
],
[
"Qual a diferença entre ngOnInit e o construtor?",
"O construtor recebe dependências. O ngOnInit roda depois que os inputs iniciais foram definidos e é o lugar de inicializar o componente."
]
],
"programacao/python": [
[
"Lista, tupla, conjunto e dicionário: qual a diferença?",
"Lista [] é mutável e ordenada. Tupla () é imutável. Conjunto {} não tem repetidos. Dicionário {k: v} guarda chave e valor."
],
[
"O que retorna [10, 20, 30, 40][1:3]?",
"[20, 30]. O fim da fatia não entra."
],
[
"Qual a armadilha de usar uma lista como valor padrão de parâmetro?",
"A lista é criada uma só vez e fica compartilhada entre as chamadas. O usual é usar None e criar dentro da função."
]
],
"programacao/estruturas-de-dados": [
[
"Pilha e fila: qual a diferença?",
"Pilha é LIFO: sai o último que entrou. Fila é FIFO: sai o primeiro que entrou."
],
[
"Qual a complexidade da busca binária e o que ela exige?",
"O(log n), e exige que os dados estejam ordenados."
],
[
"Quicksort e mergesort: qual o pior caso de cada um?",
"Quicksort: O(n²) no pior caso e O(n log n) na média. Mergesort: sempre O(n log n), com memória extra."
]
],
"seguranca-da-informacao/iso-27001-e-27002": [
[
"ISO 27001 e 27002: qual a diferença?",
"A 27001 traz os requisitos do SGSI e permite certificação. A 27002 é um guia de controles e não certifica."
],
[
"Quantos controles tem a versão 2022 e em quais temas?",
"93 controles em 4 temas: organizacionais (37), pessoas (8), físicos (14) e tecnológicos (34)."
],
[
"O que é a Declaração de Aplicabilidade?",
"Documento da ISO 27001 que lista os controles necessários, justifica inclusões e exclusões e diz se foram implementados."
]
],
"seguranca-da-informacao/criptografia-simetrica-e-assimetrica": [
[
"Qual a diferença entre criptografia simétrica e assimétrica?",
"Simétrica: uma mesma chave cifra e decifra, e é rápida. Assimétrica: par de chaves pública e privada, e é mais lenta."
],
[
"Para enviar algo sigiloso com chaves assimétricas, qual chave cifra?",
"A chave pública do destinatário. Só a chave privada dele decifra."
],
[
"AES, RSA, 3DES e ECC: quais são simétricos?",
"AES e 3DES são simétricos. RSA e ECC (curvas elípticas) são assimétricos."
]
],
"seguranca-da-informacao/hash-e-assinatura-digital": [
[
"Quais as propriedades de uma boa função hash?",
"Tamanho fixo de saída, sentido único e resistência a colisões. Mudar um bit na entrada muda muito o resultado."
],
[
"Como funciona a assinatura digital?",
"Gera-se o hash do documento e ele é assinado com a chave privada do autor. Qualquer um confere com a chave pública."
],
[
"Assinatura digital garante o quê? E o que não garante?",
"Garante autenticidade, integridade e não repúdio. Não garante confidencialidade."
]
],
"seguranca-da-informacao/certificacao-digital-e-icp-brasil": [
[
"Quem é a AC-Raiz da ICP-Brasil?",
"O ITI (Instituto Nacional de Tecnologia da Informação). Ela certifica as ACs abaixo dela, não o usuário final."
],
[
"Qual a diferença entre AC e AR?",
"A AC emite, renova e revoga certificados. A AR confere a identidade do solicitante e encaminha o pedido à AC."
],
[
"O que são LCR e OCSP?",
"Formas de saber se um certificado foi revogado. LCR é uma lista publicada; OCSP é uma consulta on-line."
]
],
"seguranca-da-informacao/firewall-ids-e-ips": [
[
"IDS e IPS: qual a diferença?",
"O IDS detecta e avisa. O IPS fica no caminho do tráfego e também bloqueia."
],
[
"Firewall stateless e stateful: qual a diferença?",
"O stateless avalia cada pacote isolado. O stateful acompanha o estado da conexão."
],
[
"O que é uma DMZ?",
"Rede intermediária entre a internet e a rede interna, onde ficam os serviços públicos, como site e e-mail."
]
],
"seguranca-da-informacao/malwares-e-ataques": [
[
"Vírus e worm: qual a diferença?",
"O vírus precisa de um arquivo hospedeiro e de execução. O worm se espalha sozinho pela rede."
],
[
"O que é ransomware?",
"Malware que bloqueia ou cifra os dados e cobra resgate. A defesa principal é backup isolado e testado."
],
[
"Phishing, spear phishing e pharming: qual a diferença?",
"Phishing é isca em massa. Spear phishing mira alguém específico. Pharming desvia para um site falso, por exemplo alterando o DNS."
]
],
"seguranca-da-informacao/owasp-top-10": [
[
"Qual categoria está em primeiro no OWASP Top 10 de 2021 e no de 2025?",
"Quebra de controle de acesso (Broken Access Control), em ambas as edições."
],
[
"Como evitar injeção de SQL?",
"Com consultas parametrizadas (prepared statements), além de validar entradas e dar o menor privilégio ao usuário do banco."
],
[
"XSS e CSRF: qual a diferença?",
"XSS executa script malicioso no navegador da vítima. CSRF faz o navegador já autenticado enviar uma requisição que a vítima não quis."
]
],
"seguranca-da-informacao/lgpd": [
[
"Controlador e operador: qual a diferença?",
"O controlador decide sobre o tratamento dos dados. O operador trata os dados em nome dele."
],
[
"O que é dado pessoal sensível?",
"Origem racial ou étnica, religião, opinião política, filiação sindical ou a organização religiosa, filosófica ou política, saúde, vida sexual, genética e biometria."
],
[
"Qual o limite da multa simples da LGPD?",
"Até 2% do faturamento do grupo no Brasil no último exercício, limitada a R$ 50 milhões por infração. Não se aplica a órgãos públicos."
]
],
"seguranca-da-informacao/vpn-e-tls": [
[
"No IPsec, qual a diferença entre AH e ESP?",
"AH dá integridade e autenticidade, sem sigilo. ESP também cifra os dados."
],
[
"IPsec em modo transporte e em modo túnel: qual a diferença?",
"Transporte protege só o conteúdo do pacote. Túnel protege o pacote inteiro e cria um novo cabeçalho IP."
],
[
"Como o TLS combina os dois tipos de criptografia?",
"Usa a assimétrica no início para autenticar e combinar a chave. Depois usa a simétrica para os dados, por ser rápida."
]
],
"seguranca-da-informacao/siem-ztna-e-pam": [
[
"O que faz um SIEM?",
"Coleta e correlaciona registros (logs) de várias fontes para detectar incidentes e gerar alertas."
],
[
"Qual a ideia central do Zero Trust?",
"Nunca confiar, sempre verificar. Estar na rede interna não dá acesso; cada pedido é avaliado. O ZTNA aplica isso ao acesso remoto."
],
[
"O que o PAM controla?",
"As contas privilegiadas, como as de administrador: cofre de senhas, acesso temporário e gravação de sessões."
]
],
"seguranca-da-informacao/iso-27005-e-gestao-de-riscos": [
[
"Quais as opções de tratamento de risco?",
"Modificar (mitigar), reter (aceitar), evitar e compartilhar (transferir)."
],
[
"Ameaça, vulnerabilidade e risco: qual a diferença?",
"Ameaça é o que pode causar dano. Vulnerabilidade é a fraqueza explorada. Risco combina a probabilidade e o impacto."
],
[
"O que é risco residual?",
"O que sobra depois do tratamento. Precisa ser aceito por quem responde pelo risco."
]
],
"seguranca-da-informacao/iso-22301-e-continuidade": [
[
"Do que trata a ISO 22301?",
"Dos requisitos de um sistema de gestão de continuidade de negócios. É certificável."
],
[
"O que é a BIA?",
"Análise de impacto nos negócios. Identifica as atividades críticas e em quanto tempo precisam voltar."
],
[
"Continuidade e recuperação de desastres são iguais?",
"Não. Continuidade mantém o negócio funcionando. Recuperação de desastres (DRP) cuida de restaurar a TI."
]
],
"redes-de-computadores/modelos-osi-e-tcp-ip": [
[
"Quais as 7 camadas OSI, de baixo para cima?",
"Física, enlace, rede, transporte, sessão, apresentação e aplicação."
],
[
"Qual a unidade de dados de cada camada?",
"Transporte: segmento. Rede: pacote. Enlace: quadro. Física: bit."
],
[
"Em qual camada atuam o switch comum, o roteador e o hub?",
"Switch: enlace (2). Roteador: rede (3). Hub: física (1)."
]
],
"redes-de-computadores/tcp-e-udp": [
[
"TCP e UDP: qual a diferença?",
"TCP tem conexão, confirma a entrega e ordena. UDP não garante entrega nem ordem, mas é mais leve."
],
[
"Como é o aperto de mão do TCP?",
"Em três vias: SYN, SYN-ACK e ACK."
],
[
"Controle de fluxo e de congestionamento: qual a diferença?",
"Fluxo protege o receptor (janela deslizante). Congestionamento protege a rede (partida lenta, por exemplo)."
]
],
"redes-de-computadores/ipv4-ipv6-e-sub-redes": [
[
"Quantos hosts úteis tem uma rede /26?",
"62. São 6 bits de host: 64 endereços menos o de rede e o de broadcast."
],
[
"Quais as faixas privadas do IPv4?",
"10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16."
],
[
"Quantos bits tem o IPv6, e ele usa broadcast?",
"128 bits. Não usa broadcast: usa unicast, multicast e anycast."
]
],
"redes-de-computadores/dns-dhcp-e-nat": [
[
"Para que servem os registros A, AAAA, MX e CNAME?",
"A aponta para IPv4, AAAA para IPv6, MX para o servidor de e-mail e CNAME cria um apelido."
],
[
"Quais as quatro etapas do DHCP?",
"Discover, Offer, Request e Acknowledge (DORA)."
],
[
"O que faz o NAT com sobrecarga (PAT)?",
"Permite que vários dispositivos internos saiam com um só IP público, diferenciados pela porta."
]
],
"redes-de-computadores/http-smtp-e-outros-protocolos": [
[
"Quais as portas de SSH, DNS, HTTP e HTTPS?",
"SSH 22, DNS 53, HTTP 80 e HTTPS 443."
],
[
"SMTP, POP3 e IMAP: qual a diferença?",
"SMTP envia. POP3 baixa as mensagens. IMAP mantém tudo no servidor e sincroniza."
],
[
"Quais as portas do FTP?",
"21 para controle e 20 para dados no modo ativo."
]
],
"redes-de-computadores/switches-roteadores-e-cabeamento": [
[
"O que o switch usa para encaminhar quadros?",
"A tabela de endereços MAC. Se não conhece o destino, envia por todas as portas da VLAN, menos a de origem."
],
[
"Fibra monomodo e multimodo: qual a diferença?",
"Monomodo tem núcleo fino e alcança longas distâncias. Multimodo tem núcleo maior e serve para distâncias curtas."
],
[
"Para que serve o Spanning Tree (STP)?",
"Evita laços em redes com caminhos redundantes entre switches, bloqueando portas."
]
],
"redes-de-computadores/vlan-e-lacp": [
[
"O que faz o padrão 802.1Q?",
"Marca o quadro com a identificação da VLAN, para várias VLANs passarem no mesmo enlace (trunk)."
],
[
"Como duas VLANs diferentes se comunicam?",
"Com roteamento: um roteador ou um switch de camada 3."
],
[
"Para que serve o LACP?",
"Junta vários enlaces físicos em um só lógico, com mais banda e redundância."
]
],
"redes-de-computadores/ospf-e-bgp": [
[
"OSPF e BGP: onde cada um é usado?",
"OSPF dentro de um sistema autônomo (interno). BGP entre sistemas autônomos, como na internet."
],
[
"Qual algoritmo e qual métrica o OSPF usa?",
"Dijkstra, com estado de enlace. A métrica é o custo, baseado na banda."
],
[
"Vetor de distância e estado de enlace: dê um exemplo de cada.",
"Vetor de distância: RIP, que conta saltos (máximo 15). Estado de enlace: OSPF."
]
],
"redes-de-computadores/snmp-e-monitoramento": [
[
"Quais os componentes do SNMP?",
"Gerente, agente e MIB, a base com os objetos que podem ser monitorados."
],
[
"Qual a diferença entre GET e TRAP no SNMP?",
"GET: o gerente pergunta ao agente. TRAP: o agente avisa por conta própria."
],
[
"O que a versão 3 do SNMP trouxe?",
"Segurança: autenticação e criptografia. As versões 1 e 2c usam community em texto claro."
]
],
"engenharia-de-software/scrum-e-kanban": [
[
"Quais os papéis e os artefatos do Scrum?",
"Papéis: Product Owner, Scrum Master e Developers. Artefatos: Product Backlog, Sprint Backlog e Incremento."
],
[
"Qual a duração máxima da Sprint, da Planning e da Daily?",
"Sprint: um mês. Planning: 8 horas para sprint de um mês. Daily: 15 minutos."
],
[
"O que é o limite de WIP no Kanban?",
"Quantidade máxima de itens em andamento em uma etapa. Expõe gargalos e melhora o fluxo."
]
],
"engenharia-de-software/uml-classes-e-casos-de-uso": [
[
"Agregação e composição: qual a diferença?",
"Na agregação, a parte vive sem o todo (losango vazio). Na composição, a parte depende do todo (losango cheio)."
],
[
"Include e extend: qual a diferença?",
"Include é obrigatório: o caso base sempre usa o outro. Extend é opcional e ocorre sob condição."
],
[
"Cite diagramas UML estruturais e comportamentais.",
"Estruturais: classes, objetos, componentes, implantação. Comportamentais: casos de uso, sequência, atividades, estados."
]
],
"engenharia-de-software/requisitos": [
[
"Requisito funcional e não funcional: qual a diferença?",
"Funcional: o que o sistema faz. Não funcional: qualidade ou restrição, como desempenho e segurança."
],
[
"Quais as atividades da engenharia de requisitos?",
"Elicitação, análise, especificação e validação, com a gestão de mudanças ao longo de tudo."
],
[
"Verificação e validação: qual a diferença?",
"Verificação: construímos certo o produto? Validação: construímos o produto certo?"
]
],
"engenharia-de-software/testes-de-software": [
[
"Caixa-preta e caixa-branca: qual a diferença?",
"Caixa-preta testa pela especificação, sem ver o código. Caixa-branca testa a estrutura interna."
],
[
"Quais os níveis de teste?",
"Unidade, integração, sistema e aceitação."
],
[
"O que é teste de regressão?",
"Repetir testes depois de uma mudança para garantir que o que funcionava não quebrou."
]
],
"engenharia-de-software/ciclo-de-vida-e-modelos-de-processo": [
[
"Qual a característica do modelo em cascata?",
"Fases em sequência, cada uma começando após a anterior. Lida mal com mudanças tardias."
],
[
"O que marca o modelo espiral?",
"Ciclos repetidos com análise de riscos em cada volta."
],
[
"Quais as fases do RUP (Processo Unificado)?",
"Concepção, elaboração, construção e transição."
]
],
"engenharia-de-software/padroes-de-projeto": [
[
"Quais as três categorias dos padrões GoF?",
"Criacionais (Singleton, Factory Method), estruturais (Adapter, Facade) e comportamentais (Observer, Strategy)."
],
[
"Adapter e Facade: qual a diferença?",
"Adapter converte uma interface em outra esperada. Facade simplifica o acesso a um subsistema."
],
[
"O que faz o padrão Observer?",
"Avisa automaticamente vários objetos quando o estado de um objeto muda."
]
],
"engenharia-de-software/pontos-de-funcao": [
[
"Quais são as funções de dados e as de transação?",
"Dados: ALI e AIE. Transação: EE (entrada externa), SE (saída externa) e CE (consulta externa)."
],
[
"ALI e AIE: qual a diferença?",
"ALI é mantido pela própria aplicação. AIE é só lido por ela e mantido por outra."
],
[
"SE e CE: qual a diferença?",
"A saída externa tem cálculo, dado derivado ou altera comportamento. A consulta externa só recupera e mostra."
]
],
"engenharia-de-software/tdd-e-codigo-limpo": [
[
"Qual o ciclo do TDD?",
"Vermelho (teste que falha), verde (código mínimo para passar) e refatorar."
],
[
"O que significa SOLID?",
"Responsabilidade única, aberto/fechado, substituição de Liskov, segregação de interfaces e inversão de dependência."
],
[
"O que é refatorar?",
"Melhorar a estrutura interna do código sem mudar o comportamento externo."
]
],
"engenharia-de-software/arquitetura-e-microsservicos": [
[
"Monólito e microsserviços: qual a diferença?",
"Monólito é implantado como uma peça só. Microsserviços são serviços pequenos, implantados de forma independente."
],
[
"Para que serve o Circuit Breaker?",
"Interrompe chamadas a um serviço que está falhando, para o erro não se espalhar."
],
[
"O que faz um API Gateway?",
"É a porta de entrada única: encaminha requisições e centraliza autenticação, limites e registros."
]
],
"devops-e-conteineres/git-e-gitflow": [
[
"git fetch e git pull: qual a diferença?",
"fetch só baixa as novidades. pull baixa e já integra ao ramo atual."
],
[
"merge e rebase: qual a diferença?",
"merge junta os históricos e pode criar um commit de junção. rebase reaplica seus commits sobre outro ramo e reescreve o histórico."
],
[
"Quais os ramos do Gitflow?",
"Permanentes: main e develop. Temporários: feature, release e hotfix. O hotfix sai da main."
]
],
"devops-e-conteineres/ci-cd-com-gitlab-e-jenkins": [
[
"Integração, entrega e implantação contínuas: qual a diferença?",
"Integração: junta e testa a cada mudança. Entrega: deixa pronto, com aprovação manual para publicar. Implantação: publica sozinho."
],
[
"Quais arquivos definem o pipeline no GitLab e no Jenkins?",
".gitlab-ci.yml no GitLab e Jenkinsfile no Jenkins."
],
[
"Stage, job e runner no GitLab: o que são?",
"Stage é a etapa. Job é a tarefa dentro dela. Runner é quem executa."
]
],
"devops-e-conteineres/docker": [
[
"Imagem e contêiner: qual a diferença?",
"Imagem é o modelo, em camadas somente leitura. Contêiner é a execução dela, com uma camada gravável."
],
[
"CMD e ENTRYPOINT: qual a diferença?",
"ENTRYPOINT define o executável fixo. CMD dá o comando ou os argumentos padrão, trocados facilmente no docker run."
],
[
"Contêiner e máquina virtual: qual a diferença?",
"O contêiner compartilha o kernel do host. A VM tem sistema operacional próprio sobre um hipervisor."
]
],
"devops-e-conteineres/kubernetes": [
[
"O que é um Pod?",
"A menor unidade do Kubernetes: um ou mais contêineres que dividem rede e volumes."
],
[
"Deployment, StatefulSet e DaemonSet: quando usar?",
"Deployment: aplicação sem estado. StatefulSet: com identidade e armazenamento estáveis. DaemonSet: um Pod por nó."
],
[
"O que fica no plano de controle do Kubernetes?",
"API server, etcd, scheduler e controller manager. Nos nós ficam o kubelet e o kube-proxy."
]
],
"devops-e-conteineres/maven": [
[
"Qual a ordem das fases principais do Maven?",
"validate, compile, test, package, verify, install e deploy."
],
[
"install e deploy no Maven: qual a diferença?",
"install coloca o artefato no repositório local. deploy envia para o repositório remoto."
],
[
"O que identifica um artefato no Maven?",
"groupId, artifactId e version, definidos no pom.xml."
]
],
"devops-e-conteineres/rancher": [
[
"Para que serve o Rancher?",
"Gerenciar vários clusters Kubernetes em um só lugar, com controle de acesso e catálogo de aplicações."
],
[
"O que são RKE2 e K3s?",
"Distribuições de Kubernetes ligadas ao Rancher. K3s é leve, para borda e poucos recursos. RKE2 é focada em segurança."
],
[
"O Rancher substitui o Kubernetes?",
"Não. É uma camada de gestão por cima dos clusters."
]
],
"pdpj-br-e-normas-do-cnj/spring-boot-e-spring-cloud": [
[
"O que reúne a anotação @SpringBootApplication?",
"@Configuration, @EnableAutoConfiguration e @ComponentScan."
],
[
"Para que serve o Eureka?",
"Registro e descoberta de serviços: cada serviço se registra e encontra os outros pelo nome."
],
[
"Para que serve o Spring Cloud Config?",
"Centraliza as configurações dos serviços em um servidor, em geral com um repositório Git."
]
],
"pdpj-br-e-normas-do-cnj/keycloak-oauth2-e-jwt": [
[
"OAuth 2.0 e OpenID Connect: qual a diferença?",
"OAuth 2.0 trata de autorização. OpenID Connect acrescenta autenticação, com o ID Token."
],
[
"Quais as três partes de um JWT?",
"Cabeçalho, conteúdo (payload) e assinatura, separados por ponto. O conteúdo é codificado em Base64URL, não cifrado."
],
[
"O que é um realm no Keycloak?",
"Um espaço isolado com seus próprios usuários, papéis e clientes (aplicações)."
]
],
"pdpj-br-e-normas-do-cnj/rabbitmq-e-mensageria": [
[
"Quais os tipos de exchange do RabbitMQ?",
"direct (chave exata), topic (padrão com * e #), fanout (todas as filas) e headers (cabeçalhos)."
],
[
"Para que serve o ack do consumidor?",
"Confirma que a mensagem foi processada. Sem ele, a mensagem volta para a fila se o consumidor cair."
],
[
"O que é uma dead letter queue?",
"Fila que recebe mensagens rejeitadas, expiradas ou que estouraram o limite da fila."
]
],
"pdpj-br-e-normas-do-cnj/flyway-e-versionamento-de-banco": [
[
"Para que serve o Flyway?",
"Versiona mudanças de banco por scripts de migração, aplicados em ordem e uma vez só."
],
[
"Como é o nome de uma migração versionada?",
"V + versão + dois sublinhados + descrição: V2__cria_tabela.sql. As repetíveis começam com R__."
],
[
"O que acontece ao editar uma migração já aplicada?",
"O checksum muda e a validação falha. O certo é criar uma nova migração."
]
],
"pdpj-br-e-normas-do-cnj/resolucao-cnj-335-pdpj-br": [
[
"O que a Resolução CNJ 335/2020 criou?",
"A Plataforma Digital do Poder Judiciário Brasileiro (PDPJ-Br), dentro da política pública de governança do processo judicial eletrônico."
],
[
"O PJe acabou com a PDPJ-Br?",
"Não. A Resolução 335 mantém o PJe como sistema de processo eletrônico prioritário do CNJ."
],
[
"Qual a ideia técnica da PDPJ-Br?",
"Aplicações, módulos e microsserviços feitos de forma colaborativa e oferecidos em nuvem aos tribunais."
]
],
"pdpj-br-e-normas-do-cnj/resolucao-cnj-396-seguranca-cibernetica": [
[
"O que a Resolução CNJ 396/2021 instituiu?",
"A Estratégia Nacional de Segurança Cibernética do Poder Judiciário (ENSEC-PJ)."
],
[
"A ENSEC-PJ vale para o STF?",
"Não. Vale para os órgãos do Judiciário, à exceção do STF."
],
[
"O que faz uma ETIR?",
"É a equipe de tratamento e resposta a incidentes: recebe, analisa e responde aos incidentes de segurança do órgão."
]
],
"pdpj-br-e-normas-do-cnj/resolucao-cnj-468-contratacoes-de-ti": [
[
"Do que trata a Resolução CNJ 468/2022?",
"Das diretrizes para contratar soluções de TIC nos órgãos sob controle do CNJ, com base na Lei 14.133/2021."
],
[
"Quem compõe a equipe de planejamento da contratação na Resolução 468?",
"Integrantes demandante, técnico e administrativo, designados formalmente pela autoridade competente."
],
[
"Qual documento dá início ao planejamento da contratação na Resolução 468?",
"O Documento de Oficialização da Demanda (DOD), feito pela área demandante."
]
],
"sistemas-nuvem-e-backup/processos-e-memoria": [
[
"Processo e thread: qual a diferença?",
"O processo tem espaço de memória próprio. As threads de um mesmo processo compartilham memória."
],
[
"Quais as quatro condições para um deadlock?",
"Exclusão mútua, posse e espera, não preempção e espera circular. Sem uma delas, não há deadlock."
],
[
"Paginação e segmentação: qual a diferença?",
"Paginação usa blocos de tamanho fixo. Segmentação usa blocos de tamanho variável, ligados à lógica do programa."
]
],
"sistemas-nuvem-e-backup/linux-comandos-e-permissoes": [
[
"O que significa chmod 754?",
"Dono: rwx (7). Grupo: r-x (5). Outros: r-- (4)."
],
[
"Qual comando acha texto em arquivos e qual acha arquivos?",
"grep procura texto dentro dos arquivos. find procura arquivos por nome, tamanho, data etc."
],
[
"chmod e chown: qual a diferença?",
"chmod muda as permissões. chown muda o dono e o grupo."
]
],
"sistemas-nuvem-e-backup/linux-systemd-lvm-e-shell": [
[
"systemctl start e enable: qual a diferença?",
"start inicia o serviço agora. enable faz ele iniciar junto com o sistema."
],
[
"Qual a ordem das camadas do LVM?",
"Volume físico (PV), grupo de volumes (VG) e volume lógico (LV)."
],
[
"No shell, o que são $?, $# e $0?",
"$? é o código de saída do último comando, $# o número de argumentos e $0 o nome do script."
]
],
"sistemas-nuvem-e-backup/windows-server-e-active-directory": [
[
"Floresta, árvore, domínio e OU: qual a ordem?",
"A floresta contém árvores, que contêm domínios, que contêm unidades organizacionais (OU)."
],
[
"Para que servem as GPOs e em que ordem se aplicam?",
"Aplicam configurações a usuários e computadores. Ordem: local, site, domínio e OU. A última vence."
],
[
"Quais protocolos o Active Directory usa para consulta e autenticação?",
"LDAP para consultar o diretório e Kerberos para autenticar. Depende também do DNS."
]
],
"sistemas-nuvem-e-backup/iaas-paas-e-saas": [
[
"IaaS, PaaS e SaaS: o que o cliente gerencia?",
"IaaS: do sistema operacional para cima. PaaS: só a aplicação e os dados. SaaS: praticamente só o uso e os dados."
],
[
"Quais as 5 características essenciais da nuvem segundo o NIST?",
"Autoatendimento sob demanda, amplo acesso pela rede, agrupamento de recursos, elasticidade rápida e serviço medido."
],
[
"Quais os modelos de implantação de nuvem do NIST?",
"Pública, privada, comunitária e híbrida."
]
],
"sistemas-nuvem-e-backup/raid-e-armazenamento": [
[
"RAID 0, 1, 5 e 6: quantos discos podem falhar?",
"RAID 0: nenhum. RAID 1 com dois discos: um. RAID 5: um. RAID 6: dois."
],
[
"Qual a capacidade útil do RAID 5 com 4 discos de 2 TB?",
"6 TB. Um disco equivale à paridade: (4 - 1) x 2 TB."
],
[
"DAS, NAS e SAN: qual a diferença?",
"DAS: ligado direto ao servidor. NAS: arquivos pela rede (NFS, SMB). SAN: blocos por rede dedicada (Fibre Channel, iSCSI)."
]
],
"sistemas-nuvem-e-backup/backup-rto-e-rpo": [
[
"RTO e RPO: qual a diferença?",
"RTO é o tempo máximo para voltar a funcionar. RPO é quanto de dado, medido em tempo, se aceita perder."
],
[
"Incremental e diferencial: qual a diferença?",
"Incremental copia o que mudou desde o último backup de qualquer tipo. Diferencial copia o que mudou desde o último completo."
],
[
"O que é a regra 3-2-1?",
"Três cópias dos dados, em dois tipos de mídia, com uma fora do local."
]
],
"governanca-de-ti/cobit-2019": [
[
"Quais os 5 domínios do COBIT 2019?",
"EDM (governança) e APO, BAI, DSS e MEA (gestão)."
],
[
"Governança e gestão: qual a diferença no COBIT?",
"Governança avalia, dirige e monitora. Gestão planeja, constrói, executa e monitora as atividades."
],
[
"Quantos objetivos de governança e gestão tem o COBIT 2019?",
"40: 5 de governança e 35 de gestão."
]
],
"governanca-de-ti/itil-4": [
[
"Quantas práticas tem a ITIL 4, e como se dividem?",
"34: 14 de gestão geral, 17 de gestão de serviços e 3 de gestão técnica."
],
[
"Incidente, problema e mudança: qual a diferença?",
"Incidente é a interrupção do serviço. Problema é a causa. Mudança é adicionar, alterar ou remover algo que afete serviços."
],
[
"Quais as quatro dimensões da ITIL 4?",
"Organizações e pessoas; informação e tecnologia; parceiros e fornecedores; fluxos de valor e processos."
]
],
"governanca-de-ti/pmbok": [
[
"Quais os 5 grupos de processos do PMBOK 6?",
"Iniciação, planejamento, execução, monitoramento e controle, e encerramento."
],
[
"O que mudou do PMBOK 6 para o 7?",
"Saiu a estrutura de 49 processos em 10 áreas e entraram 12 princípios e 8 domínios de desempenho."
],
[
"Projeto e operação: qual a diferença?",
"Projeto é temporário e gera resultado único. Operação é contínua e repetitiva."
]
],
"governanca-de-ti/planejamento-da-contratacao-de-ti": [
[
"Quais as três fases da contratação de TIC na IN SGD/ME 94/2022?",
"Planejamento da contratação, seleção do fornecedor e gestão do contrato."
],
[
"Estudo técnico preliminar e termo de referência: qual a diferença?",
"O ETP analisa a necessidade e escolhe a melhor solução. O TR detalha o objeto e as condições para contratar."
],
[
"Quem integra a equipe de planejamento na IN SGD/ME 94/2022?",
"Integrantes requisitante, técnico e administrativo."
]
],
"dados-e-inteligencia-artificial/data-warehouse-e-etl": [
[
"Quais as características de um data warehouse segundo Inmon?",
"Orientado por assunto, integrado, não volátil e variante no tempo."
],
[
"ETL e ELT: qual a diferença?",
"No ETL os dados são transformados antes da carga. No ELT são carregados brutos e transformados no destino."
],
[
"Data warehouse, data mart e data lake: qual a diferença?",
"Warehouse: dados tratados da organização toda. Mart: recorte de uma área. Lake: dados brutos de vários formatos."
]
],
"dados-e-inteligencia-artificial/olap-e-modelagem-dimensional": [
[
"Fato e dimensão: qual a diferença?",
"O fato guarda medidas, como valor e quantidade. A dimensão dá o contexto: tempo, produto, local."
],
[
"Esquema estrela e floco de neve: qual a diferença?",
"Na estrela, as dimensões não são normalizadas. No floco de neve, são divididas em mais tabelas."
],
[
"Drill-down, roll-up, slice e dice: o que fazem?",
"Drill-down detalha. Roll-up resume. Slice fixa um valor de uma dimensão. Dice filtra várias dimensões."
]
],
"dados-e-inteligencia-artificial/aprendizado-supervisionado-e-nao-supervi": [
[
"Supervisionado e não supervisionado: qual a diferença?",
"Supervisionado aprende com dados rotulados. Não supervisionado busca padrões sem rótulos."
],
[
"Classificação, regressão e agrupamento: qual a diferença?",
"Classificação prevê categoria. Regressão prevê número. Agrupamento (não supervisionado) junta itens parecidos."
],
[
"O que é overfitting?",
"O modelo decora os dados de treino e vai mal com dados novos."
]
],
"dados-e-inteligencia-artificial/metricas-de-avaliacao": [
[
"Precisão e revocação (recall): qual a diferença?",
"Precisão: dos que marquei como positivos, quantos eram. Revocação: dos que eram positivos, quantos encontrei."
],
[
"Por que a acurácia engana em classes desbalanceadas?",
"Se 99% são negativos, chutar sempre \"negativo\" dá 99% de acurácia sem achar nenhum positivo."
],
[
"O que é o F1?",
"A média harmônica entre precisão e revocação."
]
],
"dados-e-inteligencia-artificial/ia-generativa-e-llms": [
[
"O que é RAG?",
"Geração com busca: o sistema recupera documentos e os entrega ao modelo para responder com base neles."
],
[
"O que é alucinação em um LLM?",
"Resposta que parece convincente, mas é falsa ou inventada."
],
[
"Qual mecanismo é a base da arquitetura Transformer?",
"A atenção (self-attention), que pesa a relação entre as partes do texto."
]
],
"direito-e-legislacao/direitos-e-garantias-fundamentais": [
[
"Habeas corpus, habeas data e mandado de segurança: para que serve cada um?",
"HC: liberdade de locomoção. HD: conhecer ou corrigir dados pessoais em registros públicos. MS: direito líquido e certo não amparado por HC ou HD."
],
[
"Quando a polícia pode entrar em uma casa sem consentimento?",
"Em flagrante delito, desastre ou para prestar socorro, a qualquer hora. Com ordem judicial, só durante o dia."
],
[
"Quais crimes a Constituição diz serem imprescritíveis?",
"O racismo e a ação de grupos armados, civis ou militares, contra a ordem constitucional e o Estado democrático."
]
],
"direito-e-legislacao/organizacao-do-poder-judiciario": [
[
"Quantos membros tem o CNJ e qual o mandato?",
"15 membros, com mandato de 2 anos, admitida uma recondução."
],
[
"Quantos ministros têm o STF, o STJ e o TST?",
"STF: 11. STJ: no mínimo 33. TST: 27."
],
[
"Quem o CNJ não controla?",
"O STF. O CNJ controla a atuação administrativa e financeira do Judiciário, não as decisões judiciais."
]
],
"direito-e-legislacao/principios-da-administracao-publica": [
[
"Quais os princípios expressos no art. 37 da Constituição?",
"Legalidade, impessoalidade, moralidade, publicidade e eficiência (LIMPE)."
],
[
"Legalidade para o cidadão e para a administração: qual a diferença?",
"O cidadão pode fazer tudo o que a lei não proíbe. A administração só pode fazer o que a lei autoriza."
],
[
"O que é autotutela?",
"A administração anula seus atos ilegais e revoga os inconvenientes, sem precisar do Judiciário."
]
],
"direito-e-legislacao/atos-administrativos": [
[
"Quais os elementos do ato administrativo?",
"Competência, finalidade, forma, motivo e objeto."
],
[
"Anulação e revogação: qual a diferença?",
"Anulação: ato ilegal, em regra com efeito retroativo. Revogação: ato legal, mas inconveniente, com efeito daqui para a frente."
],
[
"Quais os atributos do ato administrativo?",
"Presunção de legitimidade, autoexecutoriedade, tipicidade e imperatividade (PATI)."
]
],
"direito-e-legislacao/lei-8-112-servidores": [
[
"Quais os prazos de posse e de exercício na Lei 8.112?",
"Posse em 30 dias da nomeação. Exercício em 15 dias da posse."
],
[
"Cite três formas de provimento da Lei 8.112.",
"Entre elas: nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e recondução."
],
[
"Reintegração e reversão: qual a diferença?",
"Reintegração: volta do demitido após a demissão ser invalidada. Reversão: volta do aposentado à atividade."
]
],
"direito-e-legislacao/lei-8-429-improbidade": [
[
"Depois da Lei 14.230/2021, existe improbidade por culpa?",
"Não. Todas as modalidades exigem dolo."
],
[
"Quais os três tipos de ato de improbidade?",
"Enriquecimento ilícito (art. 9º), prejuízo ao erário (art. 10) e violação aos princípios da administração (art. 11)."
],
[
"Qual o prazo de prescrição da ação de improbidade?",
"8 anos, contados do fato ou do dia em que cessou a permanência, nas infrações permanentes."
]
],
"direito-e-legislacao/lei-9-784-processo-administrativo": [
[
"Em quanto tempo a administração pode anular ato favorável ao administrado?",
"5 anos, salvo comprovada má-fé."
],
[
"Qual o prazo do recurso administrativo e o de decisão do processo?",
"Recurso: 10 dias, salvo lei específica. Decisão: até 30 dias após a instrução, prorrogável por igual período motivado."
],
[
"O que não pode ser delegado na Lei 9.784?",
"Edição de atos normativos, decisão de recursos administrativos e matérias de competência exclusiva."
]
],
"direito-e-legislacao/lei-14-133-licitacoes": [
[
"Quais as modalidades de licitação da Lei 14.133?",
"Pregão, concorrência, concurso, leilão e diálogo competitivo. Tomada de preços e convite acabaram."
],
[
"Inexigibilidade e dispensa: qual a diferença?",
"Inexigível: a competição é inviável. Dispensa: a competição é possível, mas a lei permite contratar direto."
],
[
"Quando o pregão é obrigatório?",
"Para bens e serviços comuns, com critério de menor preço ou maior desconto."
]
],
"raciocinio-logico/proposicoes-e-conectivos": [
[
"Quando \"se P, então Q\" é falsa?",
"Só quando P é verdadeira e Q é falsa."
],
[
"Quando \"P e Q\" e \"P ou Q\" são verdadeiras?",
"\"P e Q\": só com as duas verdadeiras. \"P ou Q\": com pelo menos uma verdadeira."
],
[
"Quantas linhas tem a tabela-verdade de 4 proposições?",
"16. São 2 elevado ao número de proposições."
]
],
"raciocinio-logico/equivalencias-e-negacoes": [
[
"Qual a negação de \"se P, então Q\"?",
"\"P e não Q\". Mantém a primeira e nega a segunda."
],
[
"Quais as duas equivalências de \"se P, então Q\"?",
"\"Se não Q, então não P\" (contrapositiva) e \"não P ou Q\"."
],
[
"Qual a negação de \"todo analista estuda\"?",
"\"Algum analista não estuda\". Não é \"nenhum analista estuda\"."
]
],
"raciocinio-logico/proporcao-e-porcentagem": [
[
"Um preço sobe 20% e depois cai 20%. Volta ao valor inicial?",
"Não. 1,20 x 0,80 = 0,96: fica 4% menor."
],
[
"4 técnicos fazem um serviço em 6 dias. E 3 técnicos?",
"8 dias. É grandeza inversa: 4 x 6 = 3 x 8."
],
[
"Um produto com 25% de desconto custa R$ 150. Qual o preço original?",
"R$ 200. Divide-se 150 por 0,75."
]
],
"raciocinio-logico/sequencias": [
[
"Qual a fórmula do termo geral da PA?",
"an = a1 + (n - 1) x r."
],
[
"Qual a soma dos termos de uma PA?",
"(a1 + an) x n / 2."
],
[
"Em um ciclo que se repete a cada 7, como achar o 100º elemento?",
"Divida 100 por 7: resto 2. É igual ao 2º elemento. Se o resto for 0, é o último do ciclo."
]
],
"raciocinio-logico/probabilidade-e-contagem": [
[
"Arranjo e combinação: qual a diferença?",
"No arranjo a ordem importa (senhas, pódio). Na combinação, não (comissões)."
],
[
"Quantas comissões de 3 pessoas saem de um grupo de 5?",
"10. C(5,3) = 5! / (3! x 2!)."
],
[
"Qual a chance de sair ao menos uma cara em 3 lançamentos?",
"7/8. Calcula-se o contrário: 1 menos a chance de não sair nenhuma (1/8)."
]
],
"ingles-tecnico/leitura-de-textos-de-ti": [
[
"O que significam \"however\", \"therefore\" e \"although\"?",
"However: no entanto. Therefore: portanto. Although: embora."
],
[
"O que são skimming e scanning?",
"Skimming: leitura rápida para pegar a ideia geral. Scanning: busca por uma informação específica."
],
[
"O que significam \"unless\" e \"whether\"?",
"Unless: a menos que. Whether: se (uma coisa ou outra)."
]
],
"ingles-tecnico/vocabulario-e-falsos-cognatos": [
[
"O que significam \"actually\" e \"currently\"?",
"Actually: na verdade. Currently: atualmente."
],
[
"O que significam \"eventually\" e \"assume\"?",
"Eventually: por fim, em algum momento. Assume: supor, presumir."
],
[
"O que significam \"deploy\", \"issue\" e \"support\" em textos de TI?",
"Deploy: implantar. Issue: problema ou questão. Support: oferecer suporte, ser compatível com."
]
]
};
