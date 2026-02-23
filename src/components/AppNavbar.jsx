import { useState } from "react";
import {
  Navbar,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  NavbarToggler,
  Collapse,
  Container,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem
} from "reactstrap";
import { Link } from "react-router-dom";
import useArticles from "../hooks/useArticles";

export default function AppNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen(!isOpen);

  const { articles } = useArticles();
  const categories = [...new Set(articles.map((a) => a.category))];

  return (
    <Navbar expand="lg" className="bg-white shadow-sm py-3">
      <Container className="main-container">
        <NavbarBrand tag={Link} to="/" className="fw-bold fs-4">
          MagHub
        </NavbarBrand>

        <NavbarToggler onClick={toggle} />
        <Collapse isOpen={isOpen} navbar>
          <Nav className="ms-auto align-items-lg-center" navbar>
            <NavItem>
              <NavLink tag={Link} to="/" className="fw-semibold">
                Home
              </NavLink>
            </NavItem>

            <UncontrolledDropdown nav inNavbar>
              <DropdownToggle nav caret className="fw-semibold">
                Categories
              </DropdownToggle>
              <DropdownMenu>
                {categories.map((cat) => (
                  <DropdownItem
                    key={cat}
                    tag={Link}
                    to={`/category/${cat}`}
                  >
                    {cat}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </UncontrolledDropdown>

            <NavItem>
              <NavLink
                tag={Link}
                to="/admin"
                className="fw-semibold text-primary"
              >
                Admin
              </NavLink>
            </NavItem>
          </Nav>
        </Collapse>
      </Container>
    </Navbar>
  );
}