class ScientificCalculator {
    constructor() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = null;
        this.waitingForOperand = false;
        this.history = '';
        this.lastOperation = '';
        
        this.display = document.getElementById('current');
        this.historyDisplay = document.getElementById('history');
        
        this.updateDisplay();
        this.setupKeyboardListeners();
    }
    
    updateDisplay() {
        this.display.textContent = this.currentInput;
        this.historyDisplay.textContent = this.history;
    }
    
    setupKeyboardListeners() {
        document.addEventListener('keydown', (e) => {
            e.preventDefault();
            
            if (e.key >= '0' && e.key <= '9' || e.key === '.') {
                this.appendNumber(e.key);
            } else if (['+', '-', '*', '/'].includes(e.key)) {
                this.appendOperator(e.key);
            } else if (e.key === 'Enter' || e.key === '=') {
                this.calculate();
            } else if (e.key === 'Escape') {
                this.clearAll();
            } else if (e.key === 'Backspace') {
                this.backspace();
            } else if (e.key === '(' || e.key === ')') {
                this.appendOperator(e.key);
            }
        });
    }
    
    appendNumber(num) {
        if (this.waitingForOperand) {
            this.currentInput = num;
            this.waitingForOperand = false;
        } else {
            if (this.currentInput === '0' && num !== '.') {
                this.currentInput = num;
            } else if (num === '.' && this.currentInput.includes('.')) {
                return;
            } else {
                this.currentInput += num;
            }
        }
        this.updateDisplay();
    }
    
    appendOperator(nextOperator) {
        const inputValue = parseFloat(this.currentInput);
        
        if (nextOperator === '(' || nextOperator === ')') {
            if (this.currentInput === '0' || this.waitingForOperand) {
                this.currentInput = nextOperator;
            } else {
                this.currentInput += nextOperator;
            }
            this.waitingForOperand = false;
            this.updateDisplay();
            return;
        }
        
        if (this.previousInput === '') {
            this.previousInput = this.currentInput;
        } else if (this.operator) {
            const result = this.performCalculation();
            
            if (result === null) {
                return;
            }
            
            this.currentInput = String(result);
            this.previousInput = this.currentInput;
        }
        
        this.waitingForOperand = true;
        this.operator = nextOperator;
        this.history = `${this.previousInput} ${this.getOperatorSymbol(nextOperator)}`;
        this.updateDisplay();
    }
    
    getOperatorSymbol(op) {
        const symbols = {
            '+': '+',
            '-': '−',
            '*': '×',
            '/': '÷',
            '^': '^'
        };
        return symbols[op] || op;
    }
    
    calculate() {
        if (this.operator && this.previousInput !== '' && !this.waitingForOperand) {
            const result = this.performCalculation();
            
            if (result === null) {
                return;
            }
            
            this.lastOperation = `${this.previousInput} ${this.getOperatorSymbol(this.operator)} ${this.currentInput}`;
            this.history = `${this.lastOperation} =`;
            this.currentInput = String(result);
            this.previousInput = '';
            this.operator = null;
            this.waitingForOperand = true;
            this.updateDisplay();
        }
    }
    
    performCalculation() {
        const prev = parseFloat(this.previousInput);
        const current = parseFloat(this.currentInput);
        
        if (isNaN(prev) || isNaN(current)) {
            this.showError('Invalid input');
            return null;
        }
        
        let result;
        
        switch (this.operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    this.showError('Cannot divide by zero');
                    return null;
                }
                result = prev / current;
                break;
            case '^':
                result = Math.pow(prev, current);
                break;
            default:
                return null;
        }
        
        return this.formatResult(result);
    }
    
    formatResult(result) {
        if (isNaN(result) || !isFinite(result)) {
            this.showError('Math Error');
            return null;
        }
        
        // Round to avoid floating point precision issues
        const rounded = Math.round(result * 1e10) / 1e10;
        
        // Format large numbers in scientific notation
        if (Math.abs(rounded) > 1e10 || (Math.abs(rounded) < 1e-6 && rounded !== 0)) {
            return parseFloat(rounded.toExponential(6));
        }
        
        return rounded;
    }
    
    calculateFunction(func) {
        const current = parseFloat(this.currentInput);
        
        if (isNaN(current)) {
            this.showError('Invalid input');
            return;
        }
        
        let result;
        
        switch (func) {
            case 'sin':
                result = Math.sin(this.toRadians(current));
                break;
            case 'cos':
                result = Math.cos(this.toRadians(current));
                break;
            case 'tan':
                result = Math.tan(this.toRadians(current));
                break;
            case 'log':
                if (current <= 0) {
                    this.showError('Invalid input for log');
                    return;
                }
                result = Math.log10(current);
                break;
            case 'ln':
                if (current <= 0) {
                    this.showError('Invalid input for ln');
                    return;
                }
                result = Math.log(current);
                break;
            case 'sqrt':
                if (current < 0) {
                    this.showError('Invalid input for sqrt');
                    return;
                }
                result = Math.sqrt(current);
                break;
            case 'factorial':
                if (current < 0 || !Number.isInteger(current) || current > 170) {
                    this.showError('Invalid input for factorial');
                    return;
                }
                result = this.factorial(current);
                break;
            default:
                return;
        }
        
        const formattedResult = this.formatResult(result);
        if (formattedResult !== null) {
            this.history = `${func}(${current}) =`;
            this.currentInput = String(formattedResult);
            this.waitingForOperand = true;
            this.updateDisplay();
        }
    }
    
    toRadians(degrees) {
        return degrees * (Math.PI / 180);
    }
    
    factorial(n) {
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }
    
    appendConstant(constant) {
        let value;
        
        switch (constant) {
            case 'pi':
                value = Math.PI;
                break;
            case 'e':
                value = Math.E;
                break;
            default:
                return;
        }
        
        this.currentInput = String(this.formatResult(value));
        this.waitingForOperand = true;
        this.updateDisplay();
    }
    
    toggleSign() {
        if (this.currentInput !== '0') {
            if (this.currentInput.charAt(0) === '-') {
                this.currentInput = this.currentInput.slice(1);
            } else {
                this.currentInput = '-' + this.currentInput;
            }
            this.updateDisplay();
        }
    }
    
    clearAll() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = null;
        this.waitingForOperand = false;
        this.history = '';
        this.display.classList.remove('error');
        this.updateDisplay();
    }
    
    clearEntry() {
        this.currentInput = '0';
        this.display.classList.remove('error');
        this.updateDisplay();
    }
    
    backspace() {
        if (this.currentInput.length > 1) {
            this.currentInput = this.currentInput.slice(0, -1);
        } else {
            this.currentInput = '0';
        }
        this.updateDisplay();
    }
    
    showError(message) {
        this.currentInput = message;
        this.display.classList.add('error');
        this.waitingForOperand = true;
        this.updateDisplay();
        
        setTimeout(() => {
            this.clearAll();
        }, 2000);
    }
}

// Initialize calculator when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.calculator = new ScientificCalculator();
});

// Global functions for button clicks
function appendNumber(num) {
    window.calculator.appendNumber(num);
}

function appendOperator(op) {
    window.calculator.appendOperator(op);
}

function calculate() {
    window.calculator.calculate();
}

function calculateFunction(func) {
    window.calculator.calculateFunction(func);
}

function appendConstant(constant) {
    window.calculator.appendConstant(constant);
}

function toggleSign() {
    window.calculator.toggleSign();
}

function clearAll() {
    window.calculator.clearAll();
}

function clearEntry() {
    window.calculator.clearEntry();
}

function backspace() {
    window.calculator.backspace();
}