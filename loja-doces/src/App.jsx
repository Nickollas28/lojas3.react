import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";
import styled from "@emotion/styled";

const produtos = [
  { id: 1, nome: "Brigadeiro", preco: 3 },
  { id: 2, nome: "Beijinho", preco: 3 },
  { id: 3, nome: "Trufa", preco: 5 },
  { id: 4, nome: "Cupcake", preco: 8 }
];

// COMPONENTES ESTILIZADOS (Emotion)

const Container = styled.div`
  text-align: center;
  padding: 20px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, 250px);
  justify-content: center;
  gap: 20px;
`;

const Card = styled.div`
  background: white;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
`;

const Botao = styled.button`
  background: #d2691e;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 5px;
  cursor: pointer;

  &:hover{
    background:#a0522d;
  }
`;

// COMPONENTES

function Home(){
  return(
    <Container>
      <h1>Loja de Doces</h1>
      <p>Bem-vindo à nossa loja 🍬</p>
    </Container>
  )
}

function Vitrine(){
  return(
    <Container>

      <h1>Vitrine</h1>

      <Grid>

      {produtos.map(p => (

        <Card key={p.id}>

          <h3>{p.nome}</h3>
          <p>Preço: R$ {p.preco}</p>

          <Link to={"/produto/"+p.id}>
            <Botao>Ver detalhes</Botao>
          </Link>

        </Card>

      ))}

      </Grid>

    </Container>
  )
}

function Produto(){

  const { id } = useParams()

  const produto = produtos.find(p => p.id == id)

  if(!produto){
    return <p>Produto não encontrado</p>
  }

  return(
    <Container>

      <h1>{produto.nome}</h1>
      <p>Preço: R$ {produto.preco}</p>

      <Link to="/vitrine">
        <Botao>Voltar</Botao>
      </Link>

    </Container>
  )
}

function Sobre(){
  return(
    <Container>
      <h1>Sobre</h1>
      <p>Somos uma loja de doces artesanais.</p>
    </Container>
  )
}

function NaoEncontrado(){
  return(
    <Container>
      <h1>404</h1>
      <p>Página não encontrada</p>
    </Container>
  )
}

// APP PRINCIPAL

function App(){
  return(

    <BrowserRouter>

      <nav style={{background:"#8b4513", padding:"15px"}}>

        <Link style={{color:"white", margin:"10px"}} to="/">Início</Link>
        <Link style={{color:"white", margin:"10px"}} to="/vitrine">Vitrine</Link>
        <Link style={{color:"white", margin:"10px"}} to="/sobre">Sobre</Link>

      </nav>

      <Routes>

        <Route path="/" element={<Home/>} />

        <Route path="/vitrine" element={<Vitrine/>} />

        <Route path="/produto/:id" element={<Produto/>} />

        <Route path="/sobre" element={<Sobre/>} />

        <Route path="*" element={<NaoEncontrado/>} />

      </Routes>

    </BrowserRouter>

  )
}

export default App;