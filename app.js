const samples = {
  request: {
    soap: `POST /UserService HTTP/1.1
Content-Type: application/soap+xml; charset=utf-8

<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope
  xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
  xmlns:m="https://example.com/user">
  <soap:Header>
    <m:Auth>
      <m:Token>abc123</m:Token>
    </m:Auth>
  </soap:Header>
  <soap:Body>
    <m:GetUser>
      <m:UserId>42</m:UserId>
    </m:GetUser>
  </soap:Body>
</soap:Envelope>`,
    json: `GET /users/42 HTTP/1.1
Authorization: Bearer abc123
Accept: application/json`,
  },
  response: {
    soap: `HTTP/1.1 200 OK
Content-Type: application/soap+xml; charset=utf-8

<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope
  xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
  xmlns:m="https://example.com/user">
  <soap:Body>
    <m:GetUserResponse>
      <m:User>
        <m:Id>42</m:Id>
        <m:Name>Kovács Anna</m:Name>
        <m:City>Budapest</m:City>
      </m:User>
    </m:GetUserResponse>
  </soap:Body>
</soap:Envelope>`,
    json: `HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": 42,
  "name": "Kovács Anna",
  "city": "Budapest"
}`,
  },
  error: {
    soap: `HTTP/1.1 500 Internal Server Error
Content-Type: application/soap+xml; charset=utf-8

<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope
  xmlns:soap="http://www.w3.org/2003/05/soap-envelope">
  <soap:Body>
    <soap:Fault>
      <soap:Code>
        <soap:Value>soap:Sender</soap:Value>
      </soap:Code>
      <soap:Reason>
        <soap:Text xml:lang="hu">Ismeretlen felhasználó</soap:Text>
      </soap:Reason>
      <soap:Detail>
        <Error code="USER_NOT_FOUND"/>
      </soap:Detail>
    </soap:Fault>
  </soap:Body>
</soap:Envelope>`,
    json: `HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": "USER_NOT_FOUND",
  "message": "Ismeretlen felhasználó"
}`,
  },
};

const soapSample = document.getElementById("soap-sample");
const jsonSample = document.getElementById("json-sample");
const soapBar = document.getElementById("soap-bar");
const jsonBar = document.getElementById("json-bar");
const soapBarLabel = document.getElementById("soap-bar-label");
const jsonBarLabel = document.getElementById("json-bar-label");

function byteLength(text) {
  return new TextEncoder().encode(text).length;
}

function renderExample(kind) {
  const pair = samples[kind];
  soapSample.textContent = pair.soap;
  jsonSample.textContent = pair.json;

  const soapBytes = byteLength(pair.soap);
  const jsonBytes = byteLength(pair.json);
  const max = Math.max(soapBytes, jsonBytes, 1);
  const ratio = soapBytes / jsonBytes;

  document.querySelector('[data-bytes-for="soap"]').textContent = `${soapBytes} bájt`;
  document.querySelector('[data-bytes-for="json"]').textContent = `${jsonBytes} bájt`;

  soapBar.style.width = `${(soapBytes / max) * 100}%`;
  jsonBar.style.width = `${(jsonBytes / max) * 100}%`;
  soapBarLabel.textContent = `SOAP · ${soapBytes} B`;
  jsonBarLabel.textContent = `JSON · ${jsonBytes} B  (${ratio.toFixed(1)}×)`;
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((other) => {
      other.classList.toggle("is-active", other === tab);
      other.setAttribute("aria-selected", other === tab ? "true" : "false");
    });
    renderExample(tab.dataset.example);
  });
});

renderExample("request");

const form = document.getElementById("wizard-form");
const result = document.getElementById("wizard-result");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const answers = ["q1", "q2", "q3", "q4"].map((name) => data.get(name));
  const soapScore = answers.filter((value) => value === "soap").length;
  const jsonScore = answers.filter((value) => value === "json").length;

  let winner = "tie";
  let title = "Döntetlen — a környezet dönt";
  let kicker = "Nincs egyértelmű győztes";
  let body =
    "A négy szempont megoszlott. Ha van SOAP-örökség, tartsd a határon (adapterrel); új felületnek REST + JSON a praktikusabb.";

  if (soapScore > jsonScore) {
    winner = "soap";
    kicker = "Ajánlás";
    title = "SOAP";
    body =
      "A szerződés, a partnerstack vagy az üzenetszintű biztonság SOAP felé húz. JSON-t akkor érdemes mellé tenni, ha új, webes klienst is ki kell szolgálni — ne keverd a két szerződést egy végponton.";
  } else if (jsonScore > soapScore) {
    winner = "json";
    kicker = "Ajánlás";
    title = "JSON / REST";
    body =
      "Böngésző, mobil és gyors iteráció mellett a REST + JSON a természetes választás. SOAP-ot csak akkor tarts, ha egy meglévő WSDL-es rendszert kell megszólítani.";
  }

  result.hidden = false;
  result.dataset.winner = winner;
  document.getElementById("result-kicker").textContent = kicker;
  document.getElementById("result-title").textContent = title;
  document.getElementById("result-body").textContent = body;
  document.getElementById("result-score").textContent = `SOAP ${soapScore} · JSON ${jsonScore}`;
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
