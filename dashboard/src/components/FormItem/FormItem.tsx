import { useState, useRef, type ChangeEvent, type FormEvent } from "react";
import { Form, Button, Image } from "react-bootstrap";
import type { FormProps } from "../../interfaces/interfaces";
import "./FormItem.css";
function FormItem({ inputs, dataHandle, submit, initialValues }: FormProps) {

  const formData = useRef<Record<string, any>>(initialValues || {});

  const fileInput = inputs.find((input) => input.type === "file");
  const existingImage =
    fileInput && initialValues ? initialValues[fileInput.name] : null;

  const [preview, setPreview] = useState<string | null>(existingImage);

  const sendData = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("Submitting Data:", formData.current);
    dataHandle(formData.current);
  };

  return (
    <Form onSubmit={(event) => sendData(event)}>
      <div className="d-flex justify-content-between  gap-34">
        <div className="left-col w-50">
          {inputs
            .filter((input) => input.type !== "file")
            .map((input, index) => (
              <Form.Group
                key={index}
                className="mb-64"
                controlId={`input-${index}`}
              >
                <Form.Label className="fs-2 label-gray">{input.label}</Form.Label>
                <Form.Control
                  type={input.type}
                  placeholder={input.placeholder}
                  defaultValue={initialValues?.[input.name] || ""}
                  onChange={(event: ChangeEvent<HTMLInputElement>) => {
                    formData.current[input.name] = event.target.value;
                  }}
                />
              </Form.Group>
            ))}
        </div>

        <div className=" w-50 h-100">
          {inputs
            .filter((input) => input.type === "file")
            .map((input, index) => (
              <div className="">
                <Form.Label className="fs-2 d-block label-gray">{input.label}</Form.Label>
                <div
                  key={index}
                  className=" text-center fileLayout"
                >
                  <Form.Control
                    type="file"
                    id={`file-${index}`}
                    className="d-none"
                    onChange={(event: ChangeEvent<HTMLInputElement>) => {
                      const file = (event.target as HTMLInputElement)
                        .files?.[0];
                      if (file) {
                        formData.current[input.name] = file;
                        setPreview(URL.createObjectURL(file));
                      }
                    }}
                  />

                  <Form.Label
                    htmlFor={`file-${index}`}
                    className="fs-2 "
                    style={{ cursor: "pointer" }}
                  >
                    {preview ? (
                      <Image
                        src={preview}
                        alt="Preview"
                        className="previewImg "
                        rounded
                        style={{ objectFit: "cover", maxHeight: "209px" }}
                      />
                    ) : (
                      <Image
                        src="/assets/icons/Upload.png"
                        alt="upload"
                        fluid
                      />
                    )}
                  </Form.Label>
                </div>
              </div>
            ))}
        </div>
      </div>

      <div className=" text-center">
        <Button className="btnSubmit fs-2 bg-orange border-0 " type="submit">
          {submit}
        </Button>
      </div>
    </Form>
  );
}

export default FormItem;
