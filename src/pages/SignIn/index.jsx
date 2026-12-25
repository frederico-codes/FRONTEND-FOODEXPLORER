import { Container, Form, Header } from "./styles";
import polygonImage from "../../assets/Polygon.png";
import { useAuth } from "../../hooks/auth";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import * as yup from "yup";

export function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const { signIn } = useAuth();

  const schema = yup.object({
    email: yup
      .string()
      .required("Email é obrigatório")
      .email("Email inválido!"),
    password: yup
      .string()
      .required("Senha é obrigatória")
      .min(6, "No mínimo 6 caracteres"),
  });

  async function handleSignIn(e) {
    e.preventDefault()
    setErrors({});

    try {
      await schema.validate({ email, password }, { abortEarly: false });

      await signIn({ email, password });
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const validationErrors = {};

        error.inner.forEach((err) => {
          validationErrors[err.path] = err.message;
        });

        setErrors(validationErrors);
        return;
      }

      alert("Não foi possível realizar o login");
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
      <Form onSubmit={handleSignIn} noValidate>
        <h1>Faça login</h1>
        <div>
          <label htmlFor="email">Email:</label>
          <Input
            placeholder="Exemplo: exemplo@exemplo.com.br"
            name="email"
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
            name="password"
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <span className="error">{errors.password}</span>}
        </div>
        <div className="custom-buttom">
          <Button title="Entrar" type="submit" />
        </div>

        <Link to="/register">Criar uma conta</Link>
      </Form>
    </Container>
  );
}
