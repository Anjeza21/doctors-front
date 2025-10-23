import React from "react";

function Profile() {
  return (
    <div className="d-flex flex-column align-items-start gap-3 p-3">
      <div className="card" style={{ width: "18rem" }}>
        <img src="/dok.jpg" className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">Departamenti i Neurokirurgjise</h5>
          <p className="card-text"> Diplomuar në Fakultetin e Mjekësisë, Universiteti i Tiranës (viti 2015). Specializuar në Neurologji pranë QSUT. Me eksperiencë në diagnostikimin dhe trajtimin e sëmundjeve neurologjike, përfshirë migrenat, çrregullimet e gjumit dhe sëmundjet neurodegjenerative.
          </p>
        </div>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">Ermiona</li>
          <li className="list-group-item">Sula</li>
          <li className="list-group-item">Neurologe</li>
        </ul>
        <div className="card-body">
          <a href="http://localhost:3000/appointment" className="card-link">Rezervo</a>
          <a href="http://localhost:3000/myvisits" className="card-link">Vizitat e mia</a>
        </div>
      </div>

   
      <div className="card" style={{ width: "18rem" }}>
        <img src="/dok2.jpg" className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">Departamenti i Neurokirurgjise</h5>
          <p className="card-text">
           Diplomuar në Fakultetin e Mjekësisë, Universiteti i Tiranës (viti 2014). Specializuar në Neurologji pranë QSUT. Me përvojë në diagnostikimin dhe menaxhimin e sëmundjeve të sistemit nervor, si epilepsia, skleroza multiple dhe neuropatitë periferike.
          </p>
        </div>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">Edmond</li>
          <li className="list-group-item">Kola</li>
          <li className="list-group-item">Neurolog</li>
        </ul>
        <div className="card-body">
          <a href="http://localhost:3000/appointment" className="card-link">Rezervo</a>
          <a href="http://localhost:3000/myvisits" className="card-link">Vizitat e mia</a>
        </div>
      </div>
    </div>
  );
}

export default Profile;

