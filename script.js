function runReferee() {
  const projectType = document.getElementById("projectType").value;
  const results = refereeData[projectType];

  let output = "";

  results.forEach(item => {
    output += `
      <div class="card">
        <h3>${item.stack}</h3>
        <p><b>Pros:</b> ${item.pros.join(", ")}</p>
        <p><b>Cons:</b> ${item.cons.join(", ")}</p>
        <p class="tradeoff">Trade-off: ${item.tradeoff}</p>
        <p><b>Decision Rule:</b> ${item.decision}</p>
      </div>
    `;
  });

  document.getElementById("result").innerHTML = output;
}
