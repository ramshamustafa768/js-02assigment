var season = prompt ("Enter season name");

if (season === "winter") {
document.write(`
<div class="snowflakes">
  <div class="snowflake">❅</div>
  <div class="snowflake">❆</div>
  <div class="snowflake">❅</div>
  <div class="snowflake">❆</div>
</div>
<div class="card">
    <div class="card-header">
        <h2>Hello Winter</h2>
    </div>
    <div class="card-body">
        <p><strong>Temperature:</strong> 10°C</p>
        <p>Wishing you a cozy and joyful season filled with warmth and peace.</p>
        <a href="#" class="card-btn">Send Warm Wishes</a>
    </div>
</div>
`);
}
 else if (season === "summer") {
    document.write(`
<div class="card-summer">
    <div class="emoji">☀️</div>
            <p><strong>Temperature:</strong> 35°C</p>
    <h2>Summer Season</h2>
    <p>Enjoy sunny days, cool drinks, beach trips, and summer vacations.</p>
</div>
        `)
    
} else if (season === "spring") {
    document.write(`
        <div class="flower-containerr"> 
            <div class="flower">🌸 </div>
        <div class="flower"> 🌸</div>
        <div class="flower"> 🌸 </div>
        <div class="flower"> 🌸</div>
      <div class="flower"> 🌸</div>
        <div class="flower"> 🌸</div>
        <div class="flower"> 🌸</div>
        <div class="flower"> 🌸</div>
            <div class="card-spring">
        <h2>Spring Season</h2>
        <p><strong>Temperature:</strong> 25°C</p>
        <p>Flowers bloom and nature comes alive in spring.</p>
    </div></div>
  `);
}

    
 else if (season === "Autumn" ) {
    document.write(`<div class="card-autum">
    <div class="leaf">🍂</div>
    <h2>Autumn Season</h2>
            <p><strong>Temperature:</strong> 22°C</p>
    <p>Autumn is the season of falling leaves and cool breezes.</p>
</div>
`)}
