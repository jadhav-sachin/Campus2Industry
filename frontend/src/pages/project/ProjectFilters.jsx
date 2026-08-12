import { Row, Col, Form, InputGroup } from "react-bootstrap";

import "./ProjectFilters.css";

const ProjectFilters = ({
  search,
  setSearch,
  skill,
  setSkill,
  duration,
  setDuration,
  sort,
  setSort,
}) => {

  return (
    <Row className="g-3">

      {/* =========================
                Search
            ========================= */}

      <Col lg={5} md={12}>

        <InputGroup>

          <InputGroup.Text>
            <i className="bi bi-search"></i>
          </InputGroup.Text>

          <Form.Control
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </InputGroup>

      </Col>


      {/* =========================
                Skill
            ========================= */}

      <Col lg={2} md={4}>

        <Form.Select
          value={skill}
          onChange={(e) =>
            setSkill(e.target.value)
          }
        >

          <option value="">
            All Skills
          </option>

          <option value="React">
            React
          </option>

          <option value="Node.js">
            Node.js
          </option>

          <option value="MongoDB">
            MongoDB
          </option>

          <option value="Java">
            Java
          </option>

          <option value="Python">
            Python
          </option>

        </Form.Select>

      </Col>


      {/* =========================
                Duration
            ========================= */}

      <Col lg={2} md={4}>

        <Form.Select
          value={duration}
          onChange={(e) =>
            setDuration(e.target.value)
          }
        >

          <option value="">
            Duration
          </option>

          <option value="1 Month">
            1 Month
          </option>

          <option value="3 Months">
            3 Months
          </option>

          <option value="6 Months">
            6 Months
          </option>

        </Form.Select>

      </Col>


      {/* =========================
                Sort
            ========================= */}

      <Col lg={3} md={4}>

        <Form.Select
          value={sort}
          onChange={(e) =>
            setSort(e.target.value)
          }
        >

          <option value="">
            Sort By
          </option>

          <option value="latest">
            Latest
          </option>

          <option value="duration-low">
            Duration: Low to High
          </option>

          <option value="duration-high">
            Duration: High to Low
          </option>
        </Form.Select>
      </Col>
    </Row>
  );
};

export default ProjectFilters;