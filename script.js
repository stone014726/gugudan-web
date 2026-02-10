document.addEventListener('DOMContentLoaded', () => {
    const numberInput = document.getElementById('numberInput');
    const generateBtn = document.getElementById('generateBtn');
    const multiplicationTableDiv = document.getElementById('multiplicationTable');

    const generateMultiplicationTable = () => {
        const number = parseInt(numberInput.value);

        if (isNaN(number) || number < 1 || number > 9) {
            multiplicationTableDiv.innerHTML = '<p style="color: red;">1부터 9 사이의 숫자를 입력해주세요.</p>';
            return;
        }

        let tableHTML = `<h2>${number}단</h2>`;
        for (let i = 1; i <= 9; i++) {
            tableHTML += `<div>${number} x ${i} = ${number * i}</div>`;
        }
        multiplicationTableDiv.innerHTML = tableHTML;
    };

    generateBtn.addEventListener('click', generateMultiplicationTable);
    numberInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            generateMultiplicationTable();
        }
    });

    // Generate table on initial load with default value
    generateMultiplicationTable();
});