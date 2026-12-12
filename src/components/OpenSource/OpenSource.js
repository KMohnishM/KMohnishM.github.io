import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import Particle from "../Particle";
import { BsGithub } from "react-icons/bs";

const OSS_CONTRIBUTIONS = [
  {
    name: "Debezium",
    subtitle: "GSoC 2026 Contributor - AI Infrastructure & Developer Tooling",
    description:
      "Designed and built PyDebeziumAI (debezium-ai-python), a real-time CDC integration layer streaming relational database changes into LangChain and LangGraph vector stores (Chroma, PGVector, Milvus). Contributed production code across debezium-ai-python, debezium-examples, debezium-quarkus, and debezium core covering connector improvements, Quarkus tooling, and Sphinx CI documentation.",
    highlights: [
      "PyDebeziumAI CDC-to-vector-store synchronization library",
      "Real-time semantic sync pipelines for RAG consistency",
      "Cross-repo contributions in Core, Quarkus, and Examples",
    ],
    links: [
      {
        label: "debezium-ai-python",
        url: "https://github.com/debezium/debezium-ai-python/pulls?q=author:KMohnishM",
      },
      {
        label: "debezium-examples",
        url: "https://github.com/debezium/debezium-examples/pulls?q=author:KMohnishM",
      },
      {
        label: "debezium-quarkus",
        url: "https://github.com/debezium/debezium-quarkus/pulls?q=author:KMohnishM",
      },
      {
        label: "debezium",
        url: "https://github.com/debezium/debezium/pulls?q=author:KMohnishM",
      },
    ],
  },
  {
    name: "Filament",
    subtitle: "Open Source Contributor - galaxy-io/filament",
    description:
      "Contributed production Go features to the Filament data movement and connector platform, expanding ingestion sources and HTTP template capabilities across multiple merged pull requests.",
    highlights: [
      "feat(connector): add GitLab source (#660 / #779)",
      "feat(connector): add Typeform source (#660 / #711)",
      "feat(connector): add Zendesk source (#660 / #700)",
      "feat(http): add basename filter to template parser (#703 / #710)",
    ],
    links: [
      {
        label: "Pull Requests",
        url: "https://github.com/galaxy-io/filament/pulls?q=author:KMohnishM",
      },
    ],
  },
  {
    name: "OpenROAD",
    subtitle: "Open Source Contributor - VLSI Physical Design Toolchain",
    description:
      "Contributed C++ fixes to the production OpenROAD RTL-to-GDSII physical design toolchain, improving timing analysis and physical layout validation.",
    highlights: [
      "Merged dbSta fix propagating clock signal type when Liberty timing data is loaded after LEF",
      "Merged odb validation for 3D block-vector region coordinate counts",
    ],
    links: [
      {
        label: "Pull Requests",
        url: "https://github.com/The-OpenROAD-Project/OpenROAD/pulls?q=is:pr+author:KMohnishM+is:closed",
      },
    ],
  },
];

function OpenSource() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          Open Source <strong className="purple">Contributions</strong>
        </h1>
        <p style={{ color: "white" }}>
          Production engineering across distributed CDC, data pipelines, and VLSI toolchains:
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {OSS_CONTRIBUTIONS.map((item) => (
            <Col md={4} className="project-card" key={item.name}>
              <Card className="project-card-view">
                <Card.Body className="d-flex flex-column">
                  <Card.Title>
                    <span className="purple">{item.name}</span>
                  </Card.Title>
                  <Card.Subtitle
                    className="mb-3"
                    style={{ color: "#c770f0", fontSize: "0.9em" }}
                  >
                    {item.subtitle}
                  </Card.Subtitle>
                  <Card.Text style={{ textAlign: "justify" }}>
                    {item.description}
                  </Card.Text>
                  <ul
                    style={{
                      textAlign: "left",
                      paddingLeft: "18px",
                      fontSize: "0.9em",
                      color: "#e2d9f3",
                      marginBottom: "16px",
                    }}
                  >
                    {item.highlights.map((point) => (
                      <li key={point} style={{ marginBottom: "4px" }}>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto d-flex flex-wrap gap-2 justify-content-center">
                    {item.links.map((link) => (
                      <Button
                        key={link.label}
                        variant="primary"
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="sm"
                      >
                        <BsGithub /> &nbsp;
                        {link.label}
                      </Button>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default OpenSource;
