function scrollToServices(){
    document.querySelector("#services").scrollInto 
    View({behaviour:"smooth"});
}

document.querySelector("#contactForm").addEventListener("submit", function(e){
    e.preventDefault();

    const name =
    document.querySelector("#name").value;
    const feedback =
    document.querySelector("#feedback");

    feedback.textContent = `Thanks, ${name} ! Your message has been received and delivered.`;
    feedback.computedStyleMap.color ="green";

    this.reset();
});