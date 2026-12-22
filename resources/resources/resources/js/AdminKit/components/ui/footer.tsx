import { Fragment } from "react";
import { site } from "@admin/lib/site";

export function Footer() {
  return (
    <footer className="footer reveal">
      <div className="container-fluid">
        <div className="row text-body-secondary align-items-center">
          <div className="col-md-7 text-start">
            <p className="mb-0">
              <strong>Smart Farm Management System</strong> &copy; {site.year}
            </p>
          </div>
          <div className="col-md-5 text-md-end">
            <span className="small">A Web-Based Platform for Integrated Farm Operations</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
