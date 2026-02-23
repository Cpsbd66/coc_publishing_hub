import { useState, useEffect } from "react";
import {
  Container,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle
} from "reactstrap";
import { useNavigate, useParams } from "react-router-dom";
import { db } from "../../firebase";
import {
  collection,
  addDoc,
  doc,
  updateDoc,
  getDoc,
  getDocs
} from "firebase/firestore";

export default function ArticleForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    description: "",
    author: "",
    category: "",
    coverImage: "",
    contentUrl: "",
    featured: false
  });

  /* =========================
     Auto Slug Generator
  ========================= */
  const generateSlug = (title) =>
    title
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .replace(/\s+/g, "-");

  /* =========================
     Fetch Categories
  ========================= */
  useEffect(() => {
    const fetchCategories = async () => {
      const snapshot = await getDocs(collection(db, "categories"));
      setCategories(snapshot.docs.map((doc) => doc.data().name));
    };
    fetchCategories();
  }, []);

  /* =========================
     Fetch Article (Edit Mode)
  ========================= */
  useEffect(() => {
    if (!isEditMode) return;

    const fetchArticle = async () => {
      const docRef = doc(db, "articles", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setFormData(docSnap.data());
      }
    };

    fetchArticle();
  }, [id, isEditMode]);

  /* =========================
     Handle Change
  ========================= */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "title") {
      setFormData({
        ...formData,
        title: value,
        slug: generateSlug(value)
      });
    } else {
      setFormData({
        ...formData,
        [name]: type === "checkbox" ? checked : value
      });
    }
  };

  /* =========================
     Add Category
  ========================= */
  const handleAddCategory = async () => {
    if (!newCategory.trim()) return;

    await addDoc(collection(db, "categories"), {
      name: newCategory
    });

    setCategories([...categories, newCategory]);
    setFormData({ ...formData, category: newCategory });
    setNewCategory("");
  };

  /* =========================
     Submit
  ========================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.category) {
      alert("Title & Category required");
      return;
    }

    setLoading(true);

    const articleData = {
      ...formData,
      date: new Date().toISOString()
    };

    if (isEditMode) {
      const docRef = doc(db, "articles", id);
      await updateDoc(docRef, articleData);
    } else {
      await addDoc(collection(db, "articles"), articleData);
    }

    setLoading(false);
    navigate("/admin");
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md="10">
          <Card className="shadow-lg border-0">
            <CardBody>
              <CardTitle tag="h3" className="text-center mb-4">
                {isEditMode ? "Edit Article" : "Create Article"}
              </CardTitle>

              <Form onSubmit={handleSubmit}>
                <FormGroup>
                  <Label>Title</Label>
                  <Input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Slug (Auto Generated)</Label>
                  <Input name="slug" value={formData.slug} readOnly />
                </FormGroup>

                <FormGroup>
                  <Label>Description</Label>
                  <Input
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                  />
                </FormGroup>

                <Row>
                  <Col md="6">
                    <FormGroup>
                      <Label>Author</Label>
                      <Input
                        name="author"
                        value={formData.author}
                        onChange={handleChange}
                      />
                    </FormGroup>
                  </Col>

                  <Col md="6">
                    <FormGroup>
                      <Label>Category</Label>
                      <Input
                        type="select"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Category</option>
                        {categories.map((cat, index) => (
                          <option key={index} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </Input>
                    </FormGroup>
                  </Col>
                </Row>

                <FormGroup>
                  <Label>New Category</Label>
                  <Row>
                    <Col md="9">
                      <Input
                        value={newCategory}
                        onChange={(e) =>
                          setNewCategory(e.target.value)
                        }
                      />
                    </Col>
                    <Col md="3">
                      <Button
                        color="secondary"
                        className="w-100"
                        type="button"
                        onClick={handleAddCategory}
                      >
                        Add
                      </Button>
                    </Col>
                  </Row>
                </FormGroup>

                <FormGroup>
                  <Label>Cover Image (GitHub RAW URL)</Label>
                  <Input
                    name="coverImage"
                    value={formData.coverImage}
                    onChange={handleChange}
                    placeholder="https://raw.githubusercontent.com/..."
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Markdown Article URL (GitHub RAW)</Label>
                  <Input
                    name="contentUrl"
                    value={formData.contentUrl}
                    onChange={handleChange}
                    required
                  />
                </FormGroup>

                <FormGroup check className="mb-3">
                  <Input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                  />
                  <Label check>Mark as Featured Article</Label>
                </FormGroup>

                <Button
                  color="dark"
                  size="lg"
                  className="w-100"
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Publish"}
                </Button>
              </Form>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
