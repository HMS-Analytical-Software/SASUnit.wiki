
# Terminology


**Test Macro:**
SAS Code that needs to be tested.

**Test Case:**
A call of a test macro in a controlled environment to test a single(!) feature of the test macro.

**Assert:**
A macro that ensures the adherence to a single feature of the test macro.

**Test Scenario:**
The collection of all test cases for one or more test macro. A scenario covers all test cases for a specific business case (see examples scenario database_test.sas)

**Test driver:**
A program that represents a test scenario.


# Installation



## Prerequisites


Windows or Linux or AIX  
SAS® 9.4, 9.3 or 9.2 in English or German



## Download and install ZIP-file


Download the current SASUnit-Version from 
[sourceforge.net/projects/sasunit/](https://sourceforge.net/projects/sasunit/)  
Install the downloaded ZIP-file at your preferred location. For example C:\\sasunit.

*For non-Windows users:* Since the zip-file was packed in Windows you need to unpack it on a windows client and copy the files to your target platform using WinSCP or similar. This ensures correction of CR/LF (carriage return / line feed) in text and program files. Unpacking the archive directly on LINUX requires additional steps to clean CR/LF in text and program files.

After installation your folder structure should look like this:

[[img src=2_Installation_1_FolderStructure.png alt=Installation_1_FolderStructure]]   
**example:** includes a sample program to practice SASUnit and to ensure the proper functionality of SASUnit (Operational Qualification). Inside the example folder there is a predefined example to test SASUnit and to learn what SASUnit is all about.  
**saspgm:** includes the macro code for the Unit Testing Framework

[[img src=2_Installation_2_BinFolder.png alt=Installation_2_BinFolder]]  
**bin:** Includes all the scripts to run the SASUnit-code depending on which version of SAS® and which operating system you are running.

[[img src=2_Installation_3_DatFolder.png alt=Installation_3_DatFolder]]  
**dat:** Contains test- and reference data that is used in the SASUnit
examples.

[[img src=2_Installation_4_DocFolder.png alt=Installation_4_DocFolder]]  
**doc:** Contains the SASUnit- and code documentation including links that
refer to the results page. The SASUnit documentation is stored in
subdirectories depending on the chosen language.

[[img src=2_Installation_5_DocSASUnitEnFolder.png alt=Installation_5_DocSASUnitEnFolder]]    
**en:** includes the sample database and the control modul logfile  
**en\\log:** includes logfiles of test scenarios  
**en\\rep:** includes the SASUnit documentation  
**en\\tst:** includes the intermediate results of the test scenarios


## Configuration


Windows Users need to adapt paths in case their SAS®-Installation does NOT use the standard installation path.  
First the installation path in the shell script needs to be adapted to the used folder structure. Here for example you can see sasunit.9.3.windows.en.cmd  
[[img src=3_Configuration_1_ChangeCMDPath.png alt=Configuration_1_ChangeCMDPath width=100%]]    

Second the installation path in the config file needs to be changed. For example sasunit.9.3.windows.en.cfg  
[[img src=3_Configuration_2_ChangeConfigPath.png alt=3_Configuration_2_ChangeConfigPath width=100%]]    

Linux-Users need to adapt one path in any case.  
The script file for example sasunit.9.3.linux.en.sh contains a path to the SAS® executable. Please adapt this path so it suits your folder structure.
[[img src=3_Configuration_3_ChangeLinuxPath.png alt=Configuration_3_ChangeLinuxPath width=100%]]      
