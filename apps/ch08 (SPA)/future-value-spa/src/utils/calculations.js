export const calculateFutureValue = (monthlyAmount, years, interestRate) => {
    let futureValue = 0;
    const months = years * 12;
    const monthlyRate = interestRate / 12 / 100;

    for (let i = 0; i < months; i++) {
        futureValue = (futureValue + monthlyAmount) * (1 + monthlyRate);
    }

    return futureValue;
};

export const calculateInterest = (monthlyAmount, years, futureValue) => {
    const totalInvested = monthlyAmount * years * 12;
    const interest = futureValue - totalInvested;
    return interest;
};
