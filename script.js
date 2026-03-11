let zagadka = "LALKA";
let row = 0;
let koniecGry = false;

function tabela() {
    let tabela = document.getElementById("tabela");
    let i = 0; let j = 0;
    tabela.rows[i].cells.item(j).setAttribute("id", "cell" + i + j);
    document.getElementById("cell" + i + j).style.backgroundColor = "red";
}
function sprawdzLitere() {
    let slowo = document.getElementById("litera").value.toUpperCase();
    //console.log(slowo);
    document.getElementById('litera').value = "";
    document.getElementById('przycisk').disabled = true;

    let tabela = document.getElementById("tabela");
    for (let i = 0; i < 5; i++) {
        tabela.rows[row].cells.item(i).setAttribute("id", "cell" + row + i);

        let litera = document.getElementById("cell" + row + i);

        litera.innerHTML = slowo[i];
        litera.backgroundColor = 'gray';

    }
    let tempZagadka = "";
    for (let i = 0; i < 5; i++) {
        if (zagadka[i] == slowo[i]) {
            document.getElementById("cell" + row + i).style.backgroundColor = 'green';
            tempZagadka += '*';
        }
        else {
            tempZagadka += slowo[i];
        }

    }
    console.log(tempZagadka);
    let t = tempZagadka;
    tempZagadka = '';

    for (let i = 0; i < 5; i++)
        for (let j = 0; j < 5; j++)
            if (zagadka[i] == t[j]) {
                tempZagadka += '*'
                document.getElementById("cell" + row + i).style.backgroundColor = 'yellow';
            }


    row++;
    if (row == 6) {
        koniecGry = true;
        document.body.innerHTML = "";
    }
}

function startGry() {
    let tabela = document.getElementById("tabela");
    let i = 0;
    tabela.rows[i].cells.item(row).setAttribute("id", "cell" + i + row);
    document.getElementById("cell" + i + row).style.backgroundColor = "red";
}

function sprawdzPole() {
    let ileLiter = document.getElementById('litera').value.length;
    //console.log(ileLiter);
    document.getElementById('przycisk').disabled = (ileLiter != 5);
    if (koniecGry)
        document.body.innerHTML = "";
}