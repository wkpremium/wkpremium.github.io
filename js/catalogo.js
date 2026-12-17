/* =====================================================================
   WKpremium — CATÁLOGO CENTRAL
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado para alterar produtos.

   Como alterar um preço:
     Troque  preco: null   por, por exemplo,  preco: 270
     (use apenas números, sem "R$"; centavos com ponto: 189.90)
     Com preco: null o site mostra "Consulte pelo WhatsApp".

   Como adicionar um produto:
     1. Coloque as fotos em img/produtos/ (formato .webp, versão normal
        e versão "-sm" menor para miniaturas).
     2. Copie um bloco { ... } abaixo, mude o id (único, sem espaços),
        o nome, a categoria, a descrição e a lista de fotos.

   Como esconder um produto sem apagar:  ativo: false

   Categorias disponíveis (chave → nome exibido) ficam em WK_CATEGORIAS.
   "categoria" é a categoria principal (aparece no card).
   "filtros" são categorias extras em que a peça também aparece
   (ex.: um conjunto com short aparece também em "Conjunto Short").

   "descricao" é opcional: deixe "" para mostrar só o nome e o preço.
   ===================================================================== */

window.WK_CATEGORIAS = {
  conjuntos: "Conjuntos",
  "conjunto-saia": "Conjunto Saia",
  "conjunto-short": "Conjunto Short",
  "conjunto-calca": "Conjunto Calça",
  vestidos: "Vestidos",
  alfaiataria: "Alfaiataria",
  blusas: "Blusas & Moletons",
  calcas: "Calças",
  saias: "Saias"
};

/* Subdivisões que aparecem dentro da aba "Conjuntos" */
window.WK_SUBCATEGORIAS = {
  conjuntos: ["conjunto-saia", "conjunto-short", "conjunto-calca"]
};

window.WK_CATALOGO = [
  /* ---------------------------- LOTE 1 ---------------------------- */
  {
    id: "conjunto-short-off-white-sobreposicao",
    nome: "Conjunto Short com Sobreposição",
    categoria: "conjuntos", filtros: ["conjunto-short"],
    descricao: "",
    fotos: ["lote1-01", "lote1-02"],
    preco: 250, destaque: true
  },
  {
    id: "conjunto-saia-camisa-cropped-off-white",
    nome: "Conjunto Saia e Camisa Cropped",
    categoria: "conjuntos", filtros: ["conjunto-saia"],
    descricao: "",
    fotos: ["lote1-03"],
    preco: 159, destaque: true
  },
  {
    id: "conjunto-blusa-drapeada-pantalona-off-white",
    nome: "Conjunto Blusa Drapeada e Pantalona",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote1-04"],
    preco: 189, destaque: true
  },
  {
    id: "conjunto-colete-short-amarelo",
    nome: "Conjunto Colete e Short de Alfaiataria",
    categoria: "alfaiataria", filtros: ["conjuntos", "conjunto-short"],
    descricao: "",
    fotos: ["lote1-05"],
    preco: 159
  },
  {
    id: "conjunto-jaqueta-calca-amarelo-listras",
    nome: "Conjunto Jaqueta e Calça com Listras",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote1-06"],
    preco: 299
  },
  {
    id: "conjunto-blazer-calca-cinza-faixa",
    nome: "Triconjunto Blazer, Blusa e Calça com Faixa",
    categoria: "alfaiataria", filtros: ["conjuntos", "conjunto-calca"],
    descricao: "",
    fotos: ["lote1-08", "lote1-07"],
    preco: 279, destaque: true
  },
  {
    id: "vestido-curto-azul-marinho-37",
    nome: "Vestido Curto",
    categoria: "vestidos", filtros: [],
    descricao: "",
    fotos: ["lote1-09"],
    preco: 250
  },
  {
    id: "conjunto-camisa-short-marrom",
    nome: "Conjunto Camisa e Short com Relevo",
    categoria: "conjuntos", filtros: ["conjunto-short"],
    descricao: "",
    fotos: ["lote1-10"],
    preco: 159, destaque: true
  },
  {
    id: "vestido-camisetao-weekend-bear",
    nome: "Vestido Weekend",
    categoria: "vestidos", filtros: [],
    descricao: "",
    fotos: ["lote1-11"],
    preco: 250
  },
  {
    id: "vestido-chemise-preto-cinto",
    nome: "Vestido Chemise",
    categoria: "vestidos", filtros: [],
    descricao: "",
    fotos: ["lote1-12"],
    preco: 299
  },
  {
    id: "conjunto-colete-listrado-jeans-azul",
    nome: "Conjunto Colete Listrado e Calça Jeans",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote1-13"],
    preco: 250
  },
  {
    id: "conjunto-colete-listrado-jeans-marrom",
    nome: "Conjunto Colete Listrado e Calça Jeans II",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote1-14"],
    preco: 250
  },
  {
    id: "conjunto-top-pantalona-listrada-marrom",
    nome: "Conjunto Top e Pantalona Listrada",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote1-15", "lote1-16"],
    preco: 280, destaque: true
  },
  {
    id: "vestido-longo-bordo-listra",
    nome: "Vestido Longo com Listra",
    categoria: "vestidos", filtros: [],
    descricao: "",
    fotos: ["lote1-17"],
    preco: 270, destaque: true
  },
  {
    id: "conjunto-jaqueta-cropped-calca-verde",
    nome: "Conjunto Jaqueta Cropped e Calça",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote1-18"],
    preco: 299
  },
  {
    id: "vestido-camisetao-preto-urso",
    nome: "Max T-shirt Urso",
    categoria: "blusas", filtros: [],
    descricao: "",
    fotos: ["lote1-19"],
    preco: 199
  },
  {
    id: "vestido-preto-escritas-brilho",
    nome: "Vestido com Escritas em Brilho",
    categoria: "vestidos", filtros: [],
    descricao: "",
    fotos: ["lote1-20"],
    preco: 250
  },
  {
    id: "moletom-chicago-verde",
    nome: "Moletom Chicago",
    categoria: "blusas", filtros: [],
    descricao: "",
    fotos: ["lote1-21"],
    preco: 250
  },
  {
    id: "conjunto-cropped-saia-longa-preto-dourado",
    nome: "Conjunto Cropped e Saia Longa com Faixa",
    categoria: "conjuntos", filtros: ["conjunto-saia"],
    descricao: "",
    fotos: ["lote1-22", "lote1-23"],
    preco: 270, destaque: true
  },

  /* ---------------------------- LOTE 2 ---------------------------- */
  {
    id: "conjunto-cropped-renda-saia-amarelo",
    nome: "Conjunto Cropped de Renda e Saia",
    categoria: "conjuntos", filtros: ["conjunto-saia"],
    descricao: "",
    fotos: ["lote2-01"],
    preco: 159, destaque: true
  },
  {
    id: "blusa-verde-menta-renda",
    nome: "Blusa com Renda e Mangas Bufantes",
    categoria: "blusas", filtros: [],
    descricao: "",
    fotos: ["lote2-02"],
    preco: 119
  },
  {
    id: "calca-flare-verde-neon",
    nome: "Calça Flare",
    categoria: "calcas", filtros: [],
    descricao: "",
    fotos: ["lote2-03"],
    preco: 270
  },
  {
    id: "conjunto-moletom-coral-brilho",
    nome: "Conjunto Moletinho com Brilho",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote2-05", "lote2-04"],
    preco: 299
  },
  {
    id: "moletom-chicago-caramelo",
    nome: "Moletom Chicago II",
    categoria: "blusas", filtros: [],
    descricao: "",
    fotos: ["lote2-07", "lote2-06"],
    preco: 250
  },
  {
    id: "conjunto-blusa-ombro-saia-midi-bege",
    nome: "Conjunto Blusa Ombro a Ombro e Saia Midi",
    categoria: "conjuntos", filtros: ["conjunto-saia"],
    descricao: "",
    fotos: ["lote2-08"],
    preco: 270
  },
  {
    id: "conjunto-tshirt-branca-jogger-bege",
    nome: "Conjunto T-shirt e Calça Jogger",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote2-09"],
    preco: 270
  },
  {
    id: "conjunto-cropped-amarracao-magenta-pantalona",
    nome: "Conjunto Cropped com Amarração e Pantalona",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote2-10"],
    preco: 270
  },
  {
    id: "conjunto-tshirt-short-amarelo",
    nome: "Conjunto T-shirt e Short com Bordado",
    categoria: "conjuntos", filtros: ["conjunto-short"],
    descricao: "",
    fotos: ["lote2-11"],
    preco: 250
  },
  {
    id: "conjunto-tshirt-dope-short-verde",
    nome: "Conjunto T-shirt Dope by Default e Short",
    categoria: "conjuntos", filtros: ["conjunto-short"],
    descricao: "",
    fotos: ["lote2-12"],
    preco: 250
  },
  {
    id: "conjunto-colete-bege-mangas-listradas-preto",
    nome: "Conjunto Transpassado com Mangas Listradas",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote2-13"],
    preco: 320
  },
  {
    id: "conjunto-jaqueta-calca-marrom-friso",
    nome: "Conjunto Jaqueta e Calça com Friso",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote2-14"],
    preco: 299
  },
  {
    id: "conjunto-cardigan-saia-marrom-friso",
    nome: "Vestido com Cardigan",
    categoria: "vestidos", filtros: [],
    descricao: "",
    fotos: ["lote2-15"],
    preco: 280
  },
  {
    id: "conjunto-laranja-preto-mangas-listradas",
    nome: "Conjunto Transpassado com Mangas Listradas II",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote2-16"],
    preco: 320
  },
  {
    id: "conjunto-blusa-calca-verde-oliva",
    nome: "Conjunto Blusa e Calça com Botões",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote2-18", "lote2-17"],
    preco: 270, destaque: true
  },
  {
    id: "conjunto-colete-short-preto",
    nome: "Conjunto Colete e Short com Botões",
    categoria: "alfaiataria", filtros: ["conjuntos", "conjunto-short"],
    descricao: "",
    fotos: ["lote2-19"],
    preco: 170
  },
  {
    id: "conjunto-jogger-bege",
    nome: "Conjunto Blusa e Calça Jogger",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote2-20"],
    preco: 270
  },
  {
    id: "conjunto-camisa-short-costas",
    nome: "Conjunto Camisa e Short com Detalhe nas Costas",
    categoria: "conjuntos", filtros: ["conjunto-short"],
    descricao: "",
    fotos: ["lote2-21"],
    preco: 280
  },
  {
    id: "conjunto-blusa-brilho-calca-turquesa",
    nome: "Conjunto Blusa com Brilho e Calça",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote2-22"],
    preco: 299
  },
  {
    id: "conjunto-blusa-bicolor-short-marrom",
    nome: "Conjunto Blusa Bicolor e Short",
    categoria: "conjuntos", filtros: ["conjunto-short"],
    descricao: "",
    fotos: ["lote2-23"],
    preco: 170
  },
  {
    id: "calca-alfaiataria-risca-off-white",
    nome: "Calça de Alfaiataria Riscada",
    categoria: "calcas", filtros: ["alfaiataria"],
    descricao: "",
    fotos: ["lote2-24"],
    preco: 159
  },
  {
    id: "conjunto-blusa-calca-off-white",
    nome: "Conjunto Blusa e Calça com Amarração",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote2-25"],
    preco: 299
  },
  {
    id: "conjunto-vestido-midi-jaqueta-marrom",
    nome: "Conjunto Vestido Midi e Jaqueta",
    categoria: "conjuntos", filtros: ["vestidos"],
    descricao: "",
    fotos: ["lote2-26"],
    preco: 259
  },
  {
    id: "blazer-preto",
    nome: "Triconjunto Blazer, Blusa e Calça",
    categoria: "alfaiataria", filtros: ["conjuntos", "conjunto-calca"],
    descricao: "",
    fotos: ["lote2-27"],
    preco: 270
  },
  {
    id: "conjunto-blusa-pantalona-bege-amarracao",
    nome: "Conjunto Blusa e Pantalona com Amarração",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote2-28"],
    preco: 270
  },
  {
    id: "conjunto-animal-print",
    nome: "Conjunto Animal Print",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote2-29"],
    preco: 299, destaque: true
  },
  {
    id: "conjunto-tshirt-vogue-jogger-off-white",
    nome: "Conjunto T-shirt Vogue e Calça Jogger",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote2-30"],
    preco: 270
  },
  {
    id: "conjunto-tshirt-be-kind-jogger-preta",
    nome: "Conjunto T-shirt Be Kind e Calça Jogger",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote2-31"],
    preco: 270
  },
  {
    id: "conjunto-cropped-saia-renda-bordo",
    nome: "Conjunto Cropped e Saia de Renda",
    categoria: "conjuntos", filtros: ["conjunto-saia"],
    descricao: "",
    fotos: ["lote2-32"],
    preco: 189, destaque: true
  },
  {
    id: "conjunto-colete-calca-alfaiataria-bordo",
    nome: "Conjunto Colete e Calça de Alfaiataria",
    categoria: "alfaiataria", filtros: ["conjuntos", "conjunto-calca"],
    descricao: "",
    fotos: ["lote2-33"],
    preco: 189, destaque: true
  },
  {
    id: "conjunto-jaqueta-cropped-saia-longa-bordo",
    nome: "Conjunto Jaqueta e Saia",
    categoria: "conjuntos", filtros: ["conjunto-saia"],
    descricao: "",
    fotos: ["lote2-34"],
    preco: 199
  },
  {
    id: "conjunto-camisa-short-listrado-rose",
    nome: "Triconjunto Camisa, Top e Short",
    categoria: "conjuntos", filtros: ["conjunto-short"],
    descricao: "",
    fotos: ["lote2-35"],
    preco: 189
  },
  {
    id: "conjunto-tshirt-short-caqui",
    nome: "Conjunto T-shirt e Short com Bolso",
    categoria: "conjuntos", filtros: ["conjunto-short"],
    descricao: "",
    fotos: ["lote2-36"],
    preco: 170
  },
  {
    id: "conjunto-blusa-saia-longa-camadas-bege",
    nome: "Conjunto Blusa e Saia Longa em Camadas",
    categoria: "conjuntos", filtros: ["conjunto-saia"],
    descricao: "",
    fotos: ["lote2-37"],
    preco: 250, destaque: true
  },
  {
    id: "conjunto-saia-midi-tshirt-black-owned",
    nome: "Conjunto Saia Midi e T-shirt Black Owned",
    categoria: "conjuntos", filtros: ["conjunto-saia"],
    descricao: "",
    fotos: ["lote2-38"],
    preco: 199
  },
  {
    id: "conjunto-camisa-short-azul-listrado",
    nome: "Conjunto Camisa e Short",
    categoria: "conjuntos", filtros: ["conjunto-short"],
    descricao: "",
    fotos: ["lote2-39"],
    preco: 170
  },
  {
    id: "conjunto-cropped-renda-short-saia-preto",
    nome: "Conjunto Cropped de Renda e Short-Saia",
    categoria: "conjuntos", filtros: ["conjunto-short", "conjunto-saia"],
    descricao: "",
    fotos: ["lote2-40"],
    preco: 159, destaque: true
  },
  {
    id: "conjunto-blusa-calca-faixa",
    nome: "Conjunto Blusa e Calça com Faixa",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote3-01"],
    preco: 280
  },
  {
    id: "conjunto-ciganinha-short-listrado",
    nome: "Conjunto Ciganinha e Short Listrado",
    categoria: "conjuntos", filtros: ["conjunto-short"],
    descricao: "",
    fotos: ["lote3-02"],
    preco: 250
  },
  {
    id: "conjunto-regata-pantalona-listrada",
    nome: "Conjunto Regata e Pantalona Listrada",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote3-03"],
    preco: 270
  },
  {
    id: "vestido-longo-renda",
    nome: "Vestido Longo com Renda",
    categoria: "vestidos", filtros: [],
    descricao: "",
    fotos: ["lote3-04"],
    preco: 189
  },
  {
    id: "saia-curta",
    nome: "Saia Curta",
    categoria: "saias", filtros: [],
    descricao: "",
    fotos: ["lote3-05"],
    preco: 139
  },
  {
    id: "blusa-gola-alta-canelada",
    nome: "Blusa Gola Alta Canelada",
    categoria: "blusas", filtros: [],
    descricao: "",
    fotos: ["lote3-05"],
    preco: 129
  },
  {
    id: "conjunto-moletinho",
    nome: "Conjunto Moletinho",
    categoria: "conjuntos", filtros: ["conjunto-short"],
    descricao: "",
    fotos: ["lote3-06"],
    preco: 159
  },
  {
    id: "conjunto-urban-code",
    nome: "Conjunto Urban Code",
    categoria: "conjuntos", filtros: ["conjunto-short"],
    descricao: "",
    fotos: ["lote3-07"],
    preco: 250
  },
  {
    id: "conjunto-regata-short-listrado",
    nome: "Conjunto Regata e Short Listrado",
    categoria: "conjuntos", filtros: ["conjunto-short"],
    descricao: "",
    fotos: ["lote3-08"],
    preco: 250
  },
  {
    id: "conjunto-camisa-cropped-short",
    nome: "Conjunto Camisa Cropped e Short",
    categoria: "conjuntos", filtros: ["conjunto-short"],
    descricao: "",
    fotos: ["lote3-09"],
    preco: 250
  },
  {
    id: "conjunto-jaqueta-ziper-calca",
    nome: "Conjunto Jaqueta com Zíper e Calça",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote3-10", "lote3-11"],
    preco: 320
  },
  {
    id: "conjunto-corselet-saia-midi-bordada",
    nome: "Conjunto Top e Saia Midi Bordada",
    categoria: "conjuntos", filtros: ["conjunto-saia"],
    descricao: "",
    fotos: ["lote3-12"],
    preco: 189
  },
  {
    id: "vestido-midi-drapeado",
    nome: "Vestido Midi Drapeado",
    categoria: "vestidos", filtros: [],
    descricao: "",
    fotos: ["lote3-13"],
    preco: 159
  },
  {
    id: "triconjunto-camisa-top-pantalona",
    nome: "Triconjunto Camisa, Top e Pantalona",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote3-14"],
    preco: 189
  },
  {
    id: "conjunto-corselet-calca",
    nome: "Conjunto Corselet e Calça",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote3-15"],
    preco: 270
  },
  {
    id: "conjunto-regata-decote-v-calca",
    nome: "Conjunto Regata Decote V e Calça",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote3-16"],
    preco: 270
  },
  {
    id: "conjunto-blusa-ombro-so-calca",
    nome: "Conjunto Blusa Ombro Só e Calça",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote3-17"],
    preco: 280
  },
  {
    id: "conjunto-jaqueta-cropped-calca-jogger",
    nome: "Conjunto Jaqueta Cropped e Calça Jogger",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote3-18"],
    preco: 280
  },
  {
    id: "vestido-camisa",
    nome: "Vestido Camisa",
    categoria: "vestidos", filtros: [],
    descricao: "",
    fotos: ["lote3-19"],
    preco: 299
  },
  {
    id: "conjunto-blusa-short-detalhe-onca",
    nome: "Conjunto Blusa e Short com Detalhe Onça",
    categoria: "conjuntos", filtros: ["conjunto-short"],
    descricao: "",
    fotos: ["lote3-20"],
    preco: 250
  },
  {
    id: "max-tshirt-brilho",
    nome: "Max T-shirt com Brilho",
    categoria: "blusas", filtros: [],
    descricao: "",
    fotos: ["lote3-21"],
    preco: 199
  },
  {
    id: "conjunto-top-pantalona",
    nome: "Conjunto Top e Pantalona",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote3-22"],
    preco: 280
  },
  {
    id: "conjunto-jaqueta-cropped-ziper-pantalona",
    nome: "Conjunto Jaqueta Cropped com Zíper e Pantalona",
    categoria: "conjuntos", filtros: ["conjunto-calca"],
    descricao: "",
    fotos: ["lote3-23"],
    preco: 280
  }
];
