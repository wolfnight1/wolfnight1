![Mechatronics & Connected Systems — selected project illustrations](assets/project-themes.png)

# David Cifuentes
### Mechatronics · Automation · Embedded Systems · IoT

Throughout my career, I have worked with manufacturing and maintenance teams on continuous improvement and PLC automation projects across the oil and gas, plastics, food manufacturing and construction sectors.

Alongside my professional work, I have developed personal projects as a hobby, exploring electronics, embedded systems, home automation and IoT. I take pride in staying curious and keeping my mind active—learning, experimenting and developing practical solutions for both everyday life and industry.

**[Explore my engineering portfolio](https://wolfnight1.github.io/wolfnight1/)** · **[Download Project Engineer resume (PDF)](assets/David_Cifuentes_Project_Engineer_Resume.pdf)**

## Selected projects

### Ecomatic
A smart dispensing product combining embedded electronics, custom PCB development, valve control and a touchscreen operator interface. Local data management and AWS services support product and media updates.

**Focus:** Embedded systems · PCB development · Valve control · Python · Kivy · Redis · AWS · S3

*Developed product · HMI modernization. Product demonstration supplied by the developer. Video in Spanish.*

[Watch the Ecomatic product demonstration (Spanish)](https://www.youtube.com/watch?v=rrYNBxq9IxY)

### Connected hydroponics
A vertical hydroponic pilot combining ESP32 sensing and irrigation logic with local MQTT monitoring. The architecture separates embedded control from the HMI and n8n supervisory workflows.

**Focus:** ESP32 · MQTT · Mosquitto · n8n · Sensors · PlatformIO

*Development · firmware and simulation. Physical commissioning, interlocks and sensor calibration remain pending.*

### Three-axis gantry
A pick-and-place control project bringing together Zaber motion hardware, Python configuration, a CLICK PLC and a Weintek HMI. The design covers homing, sequences and industrial communication.

**Focus:** Zaber X-MCC1 · Python · CLICK PLC · Weintek HMI · Modbus TCP · ASCII

*Control architecture and implementation. Commissioning, measured performance and safety validation are not presented as verified results.*

### Bolirana electronics
An ESP32-based scoring and control project connecting physical game inputs to mobile software. Electronics documentation and Kotlin application logic cover Bluetooth messages and game-state management.

**Focus:** ESP32 · Bluetooth · Kotlin · Android · Digital I/O

*Electronics documentation · initial app logic. The Android interface is in development.*

### Home automation
A local Linux environment integrating Home Assistant, n8n and supporting services. The work spans automation workflows, service operation and documented backup and recovery procedures.

**Focus:** Home Assistant · n8n · Debian · Linux · Python · Node.js · Docker · systemd

*Local environment and recovery documentation. Full recovery on replacement hardware remains to be verified.*

### Automated OSB–EPS panel production line
A completed automated production line for non-structural composite panels made from OSB and expanded polystyrene (EPS) foam. The line uses three vacuum pick-and-place stations and scissor lifts for OSB feeding, EPS placement and finished-panel stacking, with an overhead nozzle frame and a compression roller between them.

- Structural calculations for steel support frames.
- Material and equipment selection.
- Capital cost estimates and project budgeting.
- Mechanical and electrical design of the production line.
- PLC control and automation design.
- Research and development, including process feasibility.
- Main electrical installation designed by me and approved by the Electrical Safety Authority (ESA).
- Electrical control panels designed by me and CSA-certified.
- Completed production line with an engineer-led PSSR and final sign-off.

![Concept illustration of the complete OSB–EPS panel production line](assets/osb-eps-production-line.png)

![Concept illustration of the adhesive nozzles, EPS pick-and-place and compression roller](assets/osb-eps-gantry-detail.png)

*Completed production line. Images are generated concept illustrations of the equipment.*

### Automated silo routing

Implemented PLC and HMI control for material routing across twelve silos. Two parallel rows of six handle white and gray material respectively. Material enters at the top, rests for approximately two days and discharges from the bottom toward the block mold.

- Designed the electrical control panel and programmed the Rockwell CompactLogix PLC.
- Integrated HMI selection for each silo's pneumatic inlet and outlet valves.
- Implemented twelve inlet and twelve outlet valves, with high and low level sensors on each silo.
- Reduced manual selection time and the need for operators to climb to the silo area.

**Focus:** Rockwell CompactLogix · PLC / HMI · Pneumatics · Electrical design

*Implemented. The conceptual 3D view shows the two parallel rows and simplifies piping and valve positions. The low sensor indicates material below its sensing point. Time savings were not quantified.*

![3D perspective of automated silo routing in two parallel rows](assets/silo-routing.svg)

### Plant engineering, quality and continuous improvement
Selected engineering work spanning facility planning, safety documentation, quality testing and production improvement.

- Designed the complete plant layout.
- Contributed drawings and documentation to the Fire Safety Plan.
- Developed quality control documentation for material control and EPS.
- Designed a testing machine for flexural and compression tests.
- Led continuous improvement initiatives.
- Analyzed production KPIs to identify bottlenecks and investigate production issues.

### Manufacturing concepts
A concept study exploring surface finishing and edge processing for coated composite panels, including material handling, tooling, planetary finishing mechanisms and extraction requirements.

**Focus:** Process research · Mechanical concepts · Material handling · Equipment requirements

*Research · conceptual design. Design references represent concepts rather than a built production line.*

## How I work

- Connect physical hardware with usable software interfaces.
- Design local control separately from supervisory monitoring.
- Document system architecture, integration requirements and development stages.
- Bring manufacturing and maintenance experience into practical automation projects.

---
This profile shares selected project summaries. Source code and implementation repositories remain private. Generated visuals are conceptual illustrations; the linked Ecomatic video presents the actual product.
