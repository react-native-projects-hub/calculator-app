import { useEffect, useRef, useState } from 'react';


enum Operator {
    add = '+',
    substract = '-',
    multiply = 'x',
    divide = '÷',
}


export const useCalculator = () => {

    const [formula, setFormula] = useState('0');
    const [number, setNumber] = useState('0');
    const [prevNumber, setPrevNumber] = useState('0');
    const lastOperation = useRef<Operator | undefined>(undefined);


    useEffect(() => {
        console.log("lastOperation.current", lastOperation.current);

        if (lastOperation.current) {
            console.log("formula", formula);
            const firstFormulaPart = formula.split(' ').at(0);
            console.log("firsFormulaPart", firstFormulaPart);

            setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`)
        } else {
            setFormula(number);
        }
    }, [number])

    useEffect(() => {
        const subResult = calculateSubResult();
        setPrevNumber(`${subResult}`)
    }, [formula])


    const clean = () => {

        setNumber("0");
        setPrevNumber("0");
        setFormula("0");

        lastOperation.current = undefined;

    }

    const toggleSign = () => {
        const parseNumber = parseFloat(number);
        if (parseNumber == 0)
            return setNumber("0");

        return setNumber((parseNumber * -1).toString());
    }


    const deleteLast = () => {
        const deletedNumber = number.slice(0, -1);

        if (deletedNumber === "-" || !deletedNumber) {
            return (setNumber("0"))
        }

        return setNumber(deletedNumber);
    }

    const setLastNumber = () => {

        //calcular resultado
        calculateResult();

        if (number.endsWith("."))
            setPrevNumber(number.slice(0, -1));
        else
            setPrevNumber(number);

        setNumber("0");
    }

    const divideOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.divide;
    }

    const multiplyOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.multiply;
    }

    const sumOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.add;
    }

    const substractOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.substract;
    }

    const calculateSubResult = () => {

        const [firstValue, operator, secondValue] = formula.split(' ');

        const num1 = Number(firstValue);
        const num2 = Number(secondValue);

        if (isNaN(num2))
            return num1;

        switch (operator) {
            case Operator.add:
                return num1 + num2;
            case Operator.substract:
                return num1 - num2;
            case Operator.divide:
                if (num2 === 0)
                    return "Sin definir";

                return num1 / num2;
            case Operator.multiply:
                return num1 * num2;

        }



    }

    const calculateResult = () => {
        const result = calculateSubResult();
        setFormula(`${result}`);

        lastOperation.current = undefined;

        setPrevNumber("0");
    }
    const buildNumber = (numberString: string) => {

        //verificar si el numero ya tiene punto decimal
        if (number.includes(".") && numberString === ".") return;

        if (number.startsWith("0") || number.startsWith("-0")) {

            if (numberString === ".") {
                return setNumber(number + numberString);
            }

            //evaluar si es otro cero y no hay punto 
            if (numberString === "0" && number.includes(".")) {
                return setNumber(number + numberString);
            }

            //evaluar si es diferente de 0
            if (numberString !== "0" && !number.includes(".")) {
                return setNumber(numberString);
            }

            //evitar el 0000.00000
            if (numberString === "0" && !number.includes("."))
                return;
        }

        setNumber(number + numberString);
    }

    return {
        //props
        formula,
        number,
        prevNumber,
        //methods

        buildNumber,
        clean,
        toggleSign,
        deleteLast,
        divideOperation,
        multiplyOperation,
        sumOperation,
        substractOperation,
        calculateResult,
    }


}

