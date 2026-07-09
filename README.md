# System Design Constraint Solver

## Overview

The **System Design Constraint Solver** is an interactive tool that allows users to define logical constraints and observe the solving process of a Constraint Satisfaction Problem (CSP) using the DPLL (Davis-Putnam-Logemann-Loveland) algorithm with conflict-driven clause learning (CDCL). The application is implemented in JavaScript, HTML, and CSS, and provides a clean, high-contrast black-and-white interface with a raw, oversized typographic style.

## Features

- **Constraint Input:**
  - Users can input logical constraints in the form of clauses (e.g., `A OR NOT B`). The system maintains a list of constraints entered by the user.
  
- **Constraint Management:**
  - Constraints are displayed dynamically, allowing users to verify their input in real time.

- **Solve Functionality:**
  - Users can initiate the solving process with the click of a button. The interface visualizes the solving process and outputs whether the constraints are satisfiable (SAT) or unsatisfiable (UNSAT).

- **Interactive Visualization:**
  - The solving process is visualized in a dedicated panel, showing dynamic updates as the algorithm processes the constraints (dummy visualization in the current version).

## How to Run

1. **Clone the Repository:**
    ```bash
    git clone https://github.com/your_username/system-design-constraint-solver.git
    cd system-design-constraint-solver
    ```

2. **Open Locally:**
    - Open the `index.html` file in any modern web browser (e.g., Chrome, Firefox, Edge).

3. **No Setup Required:**
    - This project does not require any server or additional dependencies. It runs entirely in the browser.

## Controls

### Input Constraints
- **Input Field:**
  - Enter a constraint in the form of a logical clause (e.g., `A OR NOT B`).
  - Click the **"Add Constraint"** button to add the input to the constraints list.
- **Constraints List:**
  - Displays the list of all constraints entered so far. Each constraint is numbered sequentially.

### Solve Constraints
- **Solve Button:**
  - Click the **"Solve"** button to trigger the solving process.
  - The solving process is visualized in the "Solving Process Visualization" panel.

## What It Demonstrates

This project demonstrates:

1. **User Interaction with Constraints:**
   - Users can dynamically input and manage logical constraints.

2. **DPLL Algorithm Visualization:**
   - The solving process involves backtracking and clause learning, presented in an accessible format for educational purposes. The current implementation includes a placeholder for the algorithm visualization, which will be replaced by the real solving logic in `script.js`.

3. **Frontend Engineering:**
   - A responsive, visually compelling user interface with high-contrast aesthetics, focusing on usability and clarity.

## Structure

- `index.html`: The primary user interface for entering constraints and viewing solving results.
- `script.js`: Implements the DPLL algorithm with conflict-driven clause learning.
- `README.md`: This file, containing an overview, instructions, and details about functionality.

## Future Enhancements

- **Replace Placeholder Logic:**
  - Replace the dummy solving process with a functional DPLL algorithm in `script.js`.

- **Enhanced Visualization:**
  - Add detailed step-by-step visualization of the algorithm's operations, such as propagations, decisions, and backtracking.

- **Constraint Validation:**
  - Implement validation of input constraints to ensure they follow correct logical syntax.

## License
This project is licensed under the MIT License. See the LICENSE file for details.
