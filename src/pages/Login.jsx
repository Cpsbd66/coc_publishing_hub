import React, { useState } from "react"
import { Container, Form, FormGroup, Label, Input, Button } from "reactstrap"
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "../firebase"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  async function submit(e) {
    e.preventDefault()
    try {
      await signInWithEmailAndPassword(auth, email, password)
      navigate("/admin")
    } catch (err) {
      alert("Login failed: " + (err.message || err))
    }
  }

  return (
    <Container className="container-centered py-5">
      <h4>Admin Login</h4>
      <Form onSubmit={submit} style={{ maxWidth: 420 }}>
        <FormGroup>
          <Label>Email</Label>
          <Input value={email} onChange={e => setEmail(e.target.value)} />
        </FormGroup>
        <FormGroup>
          <Label>Password</Label>
          <Input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </FormGroup>
        <Button color="primary">Login</Button>
      </Form>
    </Container>
  )
}