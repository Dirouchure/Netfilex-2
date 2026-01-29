 import React from "react";
import RowList from "./RowList";
import "./Row.css";

function Row({ title, fetchUrl }) {
  return (
    <section className="row">
      <h2 className="row-title">{title}</h2>
      <RowList fetchUrl={fetchUrl} />
    </section>
  );
}

export default Row;
