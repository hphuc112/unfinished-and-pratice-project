    



    let numberOfProduct = 8
    console.log(`Number of product: ${numberOfProduct}`)

    let price = 10000000
    let total = price / 50000
    console.log(`Price: ${price}, so there is total ${total} of 50`)

    let partOfTotal = 0
    if (numberOfProduct === 4){
        partOfTotal = total / 2
    } else if (numberOfProduct === 6){
        partOfTotal = total / 3
    } else if (numberOfProduct === 8){
        partOfTotal = total / 4
    } else {
        partOfTotal = total / 5
    }
    let floorPartOfTotal = Math.floor(partOfTotal)
    let priceEachPart = floorPartOfTotal * 50000



    console.log(`There is ${numberOfProduct/2} part, each ${floorPartOfTotal}, price ${priceEachPart}
=> ${numberOfProduct*priceEachPart/2} remain ${(total - floorPartOfTotal*numberOfProduct/2)*50000}`)

    let arrayRandom = [
        Math.floor(Math.random() * 5),
        Math.floor(Math.random() * 5),
        Math.floor(Math.random() * 5),
        Math.floor(Math.random() * 5),
        Math.floor(Math.random() * 4),
    ]

    let arrayProductInitial = [
        50000 *  (5 - numberOfProduct/2 + price*2/1000000 + arrayRandom[0]),
        100000 * (4 - numberOfProduct/2 + price/1000000 + arrayRandom[1]),
        150000 * (2 - numberOfProduct/2 + price/1000000 + arrayRandom[2]),
        200000 * (1 - numberOfProduct/2 + price/1000000 + arrayRandom[3]),
        250000 * (0 - numberOfProduct/2 + price/1000000 + arrayRandom[4])
    ]
    let arrayProduct = [
        priceEachPart - arrayProductInitial[0],
        priceEachPart - arrayProductInitial[1],
        priceEachPart - arrayProductInitial[2],
        priceEachPart - arrayProductInitial[3],
        priceEachPart - arrayProductInitial[4]
    ]
    //console.log(arrayProductInitial, arrayProduct)

    let arrayNumberOfProduct = [
        arrayProductInitial[0] / 50000,
        Math.floor(arrayProductInitial[1] / 100000),
        Math.floor(arrayProductInitial[2] / 150000),
        Math.floor(arrayProductInitial[3] / 200000),
        Math.floor(arrayProductInitial[4] / 250000),
    ]
    //console.log(arrayNumberOfProduct)

    let arrayNumberOfProduct2 = [
        arrayProduct[0] / 50000,
        Math.floor(arrayProduct[1] / 100000),
        Math.floor(arrayProduct[2] / 150000),
        Math.floor(arrayProduct[3] / 200000),
        Math.floor(arrayProduct[4] / 250000),
        //remainder
        arrayProduct[2] % 150000,
        arrayProduct[3] % 200000,
        arrayProduct[4] % 250000
    ]
    //console.log(arrayNumberOfProduct2)
    let totalRemainder = arrayNumberOfProduct2[5] + arrayNumberOfProduct2[6] + arrayNumberOfProduct2[7]
    + (total - floorPartOfTotal*(numberOfProduct/2))*50000
        console.log(``)
    if (numberOfProduct/2 === 5){
        console.log(`P1:  50000 x ${arrayNumberOfProduct[0]} = ${arrayProductInitial[0]}`)
        console.log(`P2: 100000 x ${arrayNumberOfProduct[1]} = ${arrayProductInitial[1]}`)
        console.log(`P3: 150000 x ${arrayNumberOfProduct[2]} = ${arrayProductInitial[2]}`)
        console.log(`P4: 200000 x ${arrayNumberOfProduct[3]} = ${arrayProductInitial[3]}`)
        console.log(`P5: 250000 x ${arrayNumberOfProduct[4]} = ${arrayProductInitial[4]}`)
        console.log(``)
        console.log(`P6: 50000  x ${arrayNumberOfProduct2[0]} = ${arrayProduct[0]}`)
        console.log(`P7: 100000 x ${arrayNumberOfProduct2[1]} = ${arrayProduct[1]}`)
        console.log(`P8: 150000 x ${arrayNumberOfProduct2[2]} = ${arrayProduct[2]} - ${arrayNumberOfProduct2[5]}`)
        console.log(`P9: 200000 x ${arrayNumberOfProduct2[3]} = ${arrayProduct[3]} - ${arrayNumberOfProduct2[6]}`)
        console.log(`P10:250000 x ${arrayNumberOfProduct2[4]} = ${arrayProduct[4]} - ${arrayNumberOfProduct2[7]}`)
        console.log(``)
        console.log(`Remainder: ${totalRemainder}`)
    } else if (numberOfProduct/2 === 4){
        console.log(`P1:  50000 x ${arrayNumberOfProduct[0]} = ${arrayProductInitial[0]}`)
        console.log(`P2: 100000 x ${arrayNumberOfProduct[1]} = ${arrayProductInitial[1]}`)
        console.log(`P3: 150000 x ${arrayNumberOfProduct[2]} = ${arrayProductInitial[2]}`)
        console.log(`P4: 200000 x ${arrayNumberOfProduct[3]} = ${arrayProductInitial[3]}`)
        console.log(``)
        console.log(`P5: 50000  x ${arrayNumberOfProduct2[0]} = ${arrayProduct[0]}`)
        console.log(`P6: 100000 x ${arrayNumberOfProduct2[1]} = ${arrayProduct[1]}`)
        console.log(`P7: 150000 x ${arrayNumberOfProduct2[2]} = ${arrayProduct[2]} - ${arrayNumberOfProduct2[5]}`)
        console.log(`P8: 200000 x ${arrayNumberOfProduct2[3]} = ${arrayProduct[3]} - ${arrayNumberOfProduct2[6]}`)
        console.log(``)
        console.log(`Remainder: ${totalRemainder}`)
    } else if (numberOfProduct/2 === 3){
        console.log(`P1:  50000 x ${arrayNumberOfProduct[0]} = ${arrayProductInitial[0]}`)
        console.log(`P2: 100000 x ${arrayNumberOfProduct[1]} = ${arrayProductInitial[1]}`)
        console.log(`P3: 150000 x ${arrayNumberOfProduct[2]} = ${arrayProductInitial[2]}`)
        console.log(``)
        console.log(`P4: 50000  x ${arrayNumberOfProduct2[0]} = ${arrayProduct[0]}`)
        console.log(`P5: 100000 x ${arrayNumberOfProduct2[1]} = ${arrayProduct[1]}`)
        console.log(`P6: 150000 x ${arrayNumberOfProduct2[2]} = ${arrayProduct[2]} - ${arrayNumberOfProduct2[5]}`)
        console.log(``)
        console.log(`Remainder: ${totalRemainder}`)
    } else {
        console.log(`P1:  50000 x ${arrayNumberOfProduct[0]} = ${arrayProductInitial[0]}`)
        console.log(`P2: 100000 x ${arrayNumberOfProduct[1]} = ${arrayProductInitial[1]}`)
        console.log(``)
        console.log(`P3: 50000  x ${arrayNumberOfProduct2[0]} = ${arrayProduct[0]}`)
        console.log(`P4: 100000 x ${arrayNumberOfProduct2[1]} = ${arrayProduct[1]}`)
        console.log(``)
        console.log(`Remainder: ${totalRemainder}`)
    }