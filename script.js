function generateBtn() {
    let input1 = +document.getElementById('inp1').value;
    let input2 = +document.getElementById('inp2').value;
    let display = document.getElementById('display');
    display.innerHTML = '';

    if (input1 > input2) {
        alert('Invalid! Check numbers.')
    };
    for (let i = input1; i <= input2; i++) {
        let columnDisplay = document.createElement('div');
        columnDisplay.style.display = 'flex'
        columnDisplay.style.flexDirection = 'column';
        columnDisplay.style.padding = '5px';

        for (let j = 1; j <= 12; j++) {
        let div = document.createElement('div');
        div.textContent = `${i} x ${j} = ${i * j} `
        columnDisplay.appendChild(div);
        }
        display.appendChild(columnDisplay);
    }
}