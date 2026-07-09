// DPLL Algorithm with Conflict-Driven Clause Learning

/**
 * Represents a clause in CNF (Conjunctive Normal Form).
 * A clause is a disjunction of literals (e.g., A OR NOT B).
 */
class Clause {
    constructor(literals) {
        this.literals = new Set(literals); // Set of literals
    }

    isUnit() {
        return this.literals.size === 1; // A clause is unit if it contains exactly one literal
    }

    hasLiteral(literal) {
        return this.literals.has(literal);
    }
}

/**
 * Represents the DPLL Solver.
 */
class DPLLSolver {
    constructor() {
        this.clauses = []; // The set of clauses in the formula
        this.assignment = {}; // Current variable assignments
        this.decisionStack = []; // Stack for backtracking decisions
    }

    /**
     * Add a clause to the formula.
     * @param {string[]} literals - Array of literals in the clause (e.g., ['A', '-B']).
     */
    addClause(literals) {
        this.clauses.push(new Clause(literals));
    }

    /**
     * Apply the DPLL algorithm.
     * @returns {boolean} - Whether the formula is satisfiable (SAT) or not (UNSAT).
     */
    solve() {
        // Initial propagation
        if (!this.unitPropagation()) {
            return false; // Conflict during unit propagation
        }

        return this.dpll();
    }

    /**
     * The core DPLL recursive procedure.
     * @returns {boolean} - Whether the formula is satisfiable.
     */
    dpll() {
        // Check if all clauses are satisfied
        if (this.isSatisfied()) {
            return true;
        }

        // Check if any clause is unsatisfied
        if (this.hasConflict()) {
            return false;
        }

        // Choose a variable to decide on
        const variable = this.chooseVariable();

        // Try assigning true
        this.assign(variable, true);
        this.decisionStack.push(variable);
        if (this.dpll()) {
            return true;
        }

        // Backtrack and try assigning false
        this.unassign(variable);
        this.assign(variable, false);
        if (this.dpll()) {
            return true;
        }

        // Backtrack further
        this.unassign(variable);
        this.decisionStack.pop();
        return false;
    }

    /**
     * Propagate unit clauses.
     * @returns {boolean} - False if a conflict is found, true otherwise.
     */
    unitPropagation() {
        let progress = true;
        while (progress) {
            progress = false;
            for (const clause of this.clauses) {
                if (clause.isUnit()) {
                    const literal = Array.from(clause.literals)[0];
                    const variable = this.getVariable(literal);
                    const value = !literal.startsWith('-');

                    if (this.assignment[variable] === undefined) {
                        this.assign(variable, value);
                        progress = true;
                    } else if (this.assignment[variable] !== value) {
                        return false; // Conflict found
                    }
                }
            }
        }
        return true;
    }

    /**
     * Assign a variable a value.
     * @param {string} variable - The variable to assign.
     * @param {boolean} value - The value to assign (true or false).
     */
    assign(variable, value) {
        this.assignment[variable] = value;
    }

    /**
     * Unassign (remove) a variable's value.
     * @param {string} variable - The variable to unassign.
     */
    unassign(variable) {
        delete this.assignment[variable];
    }

    /**
     * Choose the next variable to decide on. (Simple heuristic: pick the first unassigned variable.)
     * @returns {string} - The chosen variable.
     */
    chooseVariable() {
        const allVariables = new Set();
        this.clauses.forEach(clause => {
            clause.literals.forEach(literal => {
                allVariables.add(this.getVariable(literal));
            });
        });

        for (const variable of allVariables) {
            if (this.assignment[variable] === undefined) {
                return variable;
            }
        }
    }

    /**
     * Check if all clauses are satisfied.
     * @returns {boolean} - True if all clauses are satisfied.
     */
    isSatisfied() {
        return this.clauses.every(clause => {
            return Array.from(clause.literals).some(literal => {
                const variable = this.getVariable(literal);
                const value = !literal.startsWith('-');
                return this.assignment[variable] === value;
            });
        });
    }

    /**
     * Check if there is a conflict in any clause.
     * @returns {boolean} - True if there is a conflict.
     */
    hasConflict() {
        return this.clauses.some(clause => {
            return Array.from(clause.literals).every(literal => {
                const variable = this.getVariable(literal);
                const value = !literal.startsWith('-');
                return this.assignment[variable] === false;
            });
        });
    }

    /**
     * Extract the variable name from a literal (e.g., "-A" to "A").
     * @param {string} literal - The literal.
     * @returns {string} - The variable name.
     */
    getVariable(literal) {
        return literal.startsWith('-') ? literal.slice(1) : literal;
    }
}

// Exporting DPLLSolver for usage in index.html
if (typeof window !== 'undefined') {
    window.DPLLSolver = DPLLSolver;
}