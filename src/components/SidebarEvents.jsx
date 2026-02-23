import React from "react"
import { Card, CardBody, CardTitle, ListGroup, ListGroupItem } from "reactstrap"

export default function SidebarEvents({ events = [] }) {
  return (
    <Card className="mb-4">
      <CardBody>
        <CardTitle tag="h6">Events</CardTitle>
        <ListGroup flush>
          {events.length === 0 ? <ListGroupItem>No events</ListGroupItem> :
            events.map((e, i) => (
              <ListGroupItem key={i}>
                <div className="d-flex justify-content-between">
                  <div>{e.title}</div>
                  <small className="text-muted">{e.date}</small>
                </div>
              </ListGroupItem>
            ))
          }
        </ListGroup>
      </CardBody>
    </Card>
  )
}