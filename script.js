function majorityElement(x) {

    for (let i = 0; i < x.length; i++) {

        let count = 0;

        for (let j = 0; j < x.length; j++) {

            if (x[i] === x[j]) {
                count++;
            }
        }

        if (count>Math.floor(x.length/2)) {
            return x[i];
        }
    }

    return -1;
}

console.log(majorityElement([2,1,2]));