import { Form, Button, Container, Row, Col, Card } from "react-bootstrap";
import type { FormBasicProps } from "../../interfaces/interfaces";
import { Link } from "react-router-dom";
function FormBasic({
  title,
  description,
  submitText,
  fields,
  formData,
  handleInputChange,
  handleSubmit,
  confirm,
}: FormBasicProps) {
  return (
    <div className="d-flex align-items-center justify-content-center bg-gradient-orang min-vh-100">
      <Container className="max-w-476">
        <Row className="justify-content-center">
          <Col>
            <Card className="shadow border-0 p-42 rounded-20">
              <Card.Body>
                <Card.Img
                  src="/assets/imgs/logo.png"
                  alt="logo"
                  className=" d-block w-151  m-auto mb-43"
                ></Card.Img>

                <Card.Title className="fs-22 fw-semibold text-center mt-43">
                  {title}
                </Card.Title>

                <Card.Subtitle className="fs-14 gray-light text-center mb-50 mt-2">
                  {description}
                </Card.Subtitle>

                <Form onSubmit={handleSubmit}>
                  <Row>
                    {fields.map((field, index) => (
                      <Col md={field.md || 12} key={index}>
                        <Form.Label className="fs-14 fw-bold gray-light ">
                          {field.label}
                        </Form.Label>

                        <Form.Group>
                          {field.subFields ? (
                            <div className="d-flex gap-2">
                              {field.subFields.map((subField) => (
                                <Form.Control
                                  key={subField.controlId}
                                  type={subField.type || "text"}
                                  placeholder={subField.placeholder}
                                  value={formData[subField.controlId] || ""}
                                  id={subField.controlId}
                                  onChange={handleInputChange}
                                  className="placeholder-gray fs-12 p-3"
                                  style={{
                                    border: "1px solid #E5E5E5",
                                  }}
                                />
                              ))}
                            </div>
                          ) : (
                            <>
                              {field.type === "file" ? (
                                <div>
                                  <Form.Control
                                    type="file"
                                    id={field.controlId}
                                    onChange={handleInputChange}
                                  />
                                </div>
                              ) : (
                                <Form.Control
                                  type={field.type}
                                  id={field.controlId}
                                  placeholder={field.placeholder}
                                  value={formData[field.controlId] || ""}
                                  onChange={handleInputChange}
                                  className="p-3"
                                />
                              )}
                            </>
                          )}
                        </Form.Group>
                      </Col>
                    ))}
                  </Row>

                  <div className="d-grid gap-2 mt-4">
                    <Button
                      type="submit"
                      className="fs-14 text-white border-0 bg-orange mb-20 "
                      style={{
                        padding: "12px",
                      }}
                    >
                      {submitText}
                    </Button>
                  </div>
                </Form>

                <p className="text-center">
                  {confirm.question}
                  <Link to={confirm.link} className="orange">
                    {confirm.text}
                  </Link>
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default FormBasic;
