import type { ReactNode } from "react";

export function ProjectPreview({ id }: { id: string }): ReactNode {
  if (id === "charandevsecops") {
    return (
      <div className="project-visual inventory-visual" aria-hidden="true">
        <div className="mock-window">
          <div className="mock-topbar"><span /><span /><span /><i>INVENTORY / PRODUCTS</i></div>
          <div className="inventory-layout">
            <div className="mock-sidebar"><b>Workspace</b><span>Overview</span><strong>Products</strong><span>Reports</span></div>
            <div className="mock-content">
              <span className="mock-eyebrow">CATALOGUE</span>
              <div className="mock-heading-line"><b>Product inventory</b><i>+ Add product</i></div>
              <div className="mock-table">
                <div className="mock-table-head"><span>PRODUCT</span><span>STATUS</span><span>QUANTITY</span></div>
                {["item-row-a", "item-row-b", "item-row-c"].map((row, index) => (
                  <div className="mock-table-row" key={row}>
                    <span><i className={`mock-product-swatch swatch-${index}`} />Product item</span>
                    <span className="mock-status">In stock</span>
                    <span className="mock-quantity" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "flaskaaptry1") {
    return (
      <div className="project-visual notes-visual" aria-hidden="true">
        <div className="notes-window">
          <div className="mock-topbar"><span /><span /><span /><i>PERSONAL NOTES</i></div>
          <div className="notes-layout">
            <div className="notes-rail"><b>NOTES</b><span className="rail-active" /><span /><span /><span /></div>
            <div className="notes-content">
              <span className="mock-eyebrow">YOUR SPACE</span>
              <b className="notes-title">A place for<br />the useful things.</b>
              <div className="note-cards">
                <div><i /><span>New note</span></div>
                <div><i /><span>Saved thought</span></div>
                <div><i /><span>Quick reminder</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "spring-practice") {
    return (
      <div className="project-visual api-visual" aria-hidden="true">
        <div className="api-window">
          <div className="mock-topbar"><span /><span /><span /><i>STUDENT API / STRUCTURE</i></div>
          <div className="api-content">
            <span className="mock-eyebrow">LAYERED APPLICATION</span>
            <div className="api-flow">
              <div className="api-node"><i>01</i><b>Controller</b><span>HTTP routes</span></div>
              <span className="api-connector">→</span>
              <div className="api-node api-node-active"><i>02</i><b>Service</b><span>Business logic</span></div>
              <span className="api-connector">→</span>
              <div className="api-node"><i>03</i><b>Repository</b><span>Data access</span></div>
            </div>
            <div className="api-code-lines"><i /><i /><i /><i /></div>
          </div>
        </div>
      </div>
    );
  }

  return <div className="project-visual empty-visual" aria-hidden="true" />;
}
