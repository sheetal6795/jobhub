function Stats() {
  return (
    <section className="container py-5">

      <div className="row text-center">

        <div className="col-md-3 mb-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body">
              <h1 className="text-primary">10K+</h1>
              <p className="text-muted mb-0">Jobs Posted</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body">
              <h1 className="text-success">500+</h1>
              <p className="text-muted mb-0">Companies</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body">
              <h1 className="text-warning">25K+</h1>
              <p className="text-muted mb-0">Candidates</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body">
              <h1 className="text-danger">95%</h1>
              <p className="text-muted mb-0">Success Rate</p>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Stats;