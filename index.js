const cgpaCheck = () => {
    // let mark = 'cgpaResult.value'
    if (cgpaResult.value === '') {
        alert('Enter Your CGPA')

    } else {
        if (cgpaResult.value >= 4.5 && cgpaResult.value <= 5.0) {
            showResult.innerHTML = `Your Cgpa is ${cgpaResult.value} . And You Are in First Class Honours`
        }
        else if (cgpaResult.value >= 3.5 && cgpaResult.value <= 4.49) {
            showResult.innerHTML = `Your Cgpa is ${cgpaResult.value} . And You Are in Second Class UPPER Honours`
        }
        else if (cgpaResult.value >= 2.5 && cgpaResult.value <= 3.49) {
            showResult.innerHTML = `Your Cgpa is ${cgpaResult.value} . And You Are in Second Class LOWWER Honours`
        }
        else if (cgpaResult.value >= 1.5 && cgpaResult.value <= 2.49) {
            showResult.innerHTML = `Your Cgpa is ${cgpaResult.value} . And You Are in Third Class Honours`
        }
        else if (cgpaResult.value >= 1.0 && cgpaResult.value <= 1.49) {
            showResult.innerHTML = `Your Cgpa is ${cgpaResult.value} . And This is a pass `
        }
        else if (cgpaResult.value >= 0.0 && cgpaResult.value <= 0.99) {
            showResult.innerHTML = `Your Cgpa is ${cgpaResult.value} . You Are Advice To withdraw `
        }
        else if (cgpaResult.value < 0.0) {
            showResult.innerHTML = 'Invalid CGPA '
        }
        else if (cgpaResult.value > 5.0) {
            showResult.innerHTML = 'Invalid CGPA '
        }
    }

}