# Senior Design - CincyGuard
Repo for the senior design project in BSIT.

### Project Objectives
There will be a crime map web application that UC students will be able to check in order to tell what areas around their location are safe or not. There will be a heat map to show the most crime heavy areas, and location markers for specific recent crimes including what type they are. That way students are able to know where to be more cautious or where they can feel most safe when traveling around campus or the surrounding areas. This will answer the question, “what crimes have occurred in my area in the past, so I know which areas may be less safe?” Overall, the goal of the project is to foster feelings of safety around campus and the city in general.

### Scope
This is limited to the city of Cincinnati and UC students. This is a web app so it will not have real-time location tracking via GPS. Also, the data for the app is currently planned to be a historical view of crime data, not of live updates.

- Needs: Historical view of crime displayed on map, filterable on recency/location/type
- Wants: Accessible by UC students, "routing" via GPS
- Nice-to-haves: Location-specific alert texts sent manually by admin

### Communication Plan
The team will meet weekly via Teams for standup. Additionally, communication will occur in a Teams channel. All members will actively respond to the chat.

### Timeline/Milestones
(updated 11/26/26 to match current implementation progress)
 - Basic crime map implementation
 - Filtering (by location, type of crime, distance, etc.)
 - "Routing" (User GPS and heatmap)

1.) Project Planning & Research: Aug 24-Sep 20

2.) Wireframing & UI Design: Sep 21-Sept 30

3.) Data warehouse ingesting from API: Oct 1-Oct 15

4.) Crime map feature development: Oct 16-Nov 15

6.) Map node filters (location + crime type + recency) development: Nov 16-Dec 1

5.) User GPS location on map development: Dec 1-Jan 1

7.) Other visualizations (heatmap) feature development: Jan 2-Feb 2

8.) Nightly incremental data load/Cloud setup development: Feb 3-Mar 10

### Tools
- C#/ASP.NET 8 (backend)
- React (frontend)
- AWS Lambda and Amazon RDS for SQL Server
- Cincinnati Reported Crimes API

### Roles and Responsibilities
<small> All group members share responsibility, but the member assigned to each category will be in charge of making sure things are going smoothly and timely in said area. </small>

 - Sage (Backend Developer): back-end, data cleaning
 - Ella (Front-end Designer): front-end, testing, additional research
 - Grace (Front-end Developer & UI Design): front-end, documentation

### Road Blocks/Constraints
The data we are utilizing is a constraint in and of itself. Each data point is automatically randomized within a small location for privacy reasons. However, it will still work as a good proof of concept, especially when identifying general areas that may appear less safe.

### System Diagram
![System Diagram](<Senior Design Architecture Diagram.png>)
