import { Container, Form, Header } from "./styles";
import polygonImage from "../../assets/Polygon.png";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import { useNavigate } from "react-router-dom";
import { api } from "../../services/api";
import * as yup from "yup";


export function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const schema = yup.object({
    name: yup.string().required("Nome é obrigatório"),

    email: yup
      .string()
      .required("Email é obrigatório")
      .email("Email inválido!"),

    password: yup
      .string()
      .required("Senha é obrigatória")
      .min(6, "No mínimo 6 caracteres"),
  });



  async function handleSignUp(e) {
    e.preventDefault()
    setErrors({});

    try {
      await schema.validate({ name, email, password }, { abortEarly: false });

      await api.post("/users", { name, email, password });

      navigate("/");
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const validationErrors = {};

        error.inner.forEach((err) => {
          validationErrors[err.path] = err.message;
        });

        setErrors(validationErrors);
        return;
      }

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Não foi possível cadastrar");
      }
    }
  }

  return (
    <Container>
      <Header>
        <div className="content">
          <img src={polygonImage} alt="imagem de um polígono" />
          <p>food explorer</p>
        </div>
      </Header>
      <Form onSubmit={handleSignUp} noValidate>
        <h1>Crie sua conta</h1>
        <div>
          <label htmlFor="name">Seu nome:</label>
          <Input
            placeholder="Exemplo: Maria da Silva"
            type="text"
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>
        
        <div>
          <label htmlFor="email">Email:</label>
          <Input
            placeholder="Exemplo: exemplo@exemplo.com.br"
            type="email"
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>
        

        <div>
          <label htmlFor="password">Senha:</label>
          <Input
            placeholder="No mínimo 6 caracteres"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <span className="error">{errors.password}</span>}
        </div>
        
        <div className="custom-buttom">
          <Button title="Criar conta" type="submit" />
        </div>

        <Link to="/">Já tenho uma conta</Link>
      </Form>
    </Container>
  );
}
