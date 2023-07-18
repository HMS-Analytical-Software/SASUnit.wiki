To make changes you do within the SASUnit sourcecode replicable it is necessary to know why they were made. This is accomplished by linking the SVN commits with the IDs of the processed Sourceforge tickets.

The link is created by the SVN-Software. On each commit you will be prompted to enter an issue ID. SVN then automatically generates and sets the necessary attributes. 
After you entered the issue numbers (if multiple, then comma-separated), SVN adds the following line to your commit message (exemplary Ticket-IDs 17 & 70):
"Commit is related to the following issues: 17,70"

On uploading the text it will be scanned for a regular expression that matches this sentence and enables SVN to filter the IDs of any related tickets to create links in the SVN commit log. 