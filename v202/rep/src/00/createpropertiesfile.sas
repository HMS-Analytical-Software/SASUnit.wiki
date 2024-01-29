/** 
   \file
   \ingroup    SASUNIT_CNTL

   \brief      Creates a SASUnit properties file.

   \version    \$Revision: 659 $
   \author     \$Author: klandwich $
   \date       \$Date: 2019-04-25 16:01:34 +0200 (Do, 25 Apr 2019) $
   
   \sa         For further information please refer to https://sourceforge.net/p/sasunit/wiki/User%27s%20Guide/
               Here you can find the SASUnit documentation, release notes and license information.
   \sa         \$HeadURL: https://svn.code.sf.net/p/sasunit/code/trunk/saspgm/sasunit/_createrepdata.sas $
   \copyright  This file is part of SASUnit, the Unit testing framework for SAS(R) programs.
               For copyright information and terms of usage under the GPL license see included file readme.txt
               or https://sourceforge.net/p/sasunit/wiki/readme/.
            
   \param   d_reporting Name of dataset to be created

*/ /** \cond */ 

%macro createpropertiesfile (o_propertiesfile=
                            ,i_testdatabase  =_NONE_
                            );
   /*-- generate temporary datasets ---------------------------------------------*/
   %local 
      l_macname
      l_i
      l_ii
   ;

   %let l_macname=&sysmacroname;

   %IF %_handleError(&l_macname.
                    ,PropertiesFileMissing
                    ,&o_propertiesfile. = %str()
                    ,%nrstr(Parameter o_propertiesfile needs to be set!)
                    ,i_verbose=&g_verbose.
                    )
      %THEN %GOTO errexit;

   %if (&i_testdatabase. = _NONE_) %then %do;
      data work.tsu_input;
         tsu_project="";
         tsu_root="";
         tsu_target="";
         tsu_sasautos="";
         %do l_i=1 %to 29;
            %let l_ii = %sysfunc(putn(&l_i, z2.));
            tsu_sasautos&l_ii.="";
         %end;
         tsu_testdata="";
         tsu_refdata="";
         tsu_doc="";
         tsu_sasunitroot="";
         tsu_autoexec="";
         tsu_sascfg="";
         tsu_testcoverage=.;
         tsu_verbose=.;
         tsu_crossref=.;
         tsu_crossrefsasunit=.;
         tsu_language="";
      run;
   %end;

   data _NULL_;
      file "&o_propertiesfile.";
      if (&i_testdatabase. = _NONE_) then do;
         set work.tsu_input;
      end;
      else do; 
         set target.tsu;
      end;
      array autocallpaths[*] tsu_sasautos:;
      put "# SASUnit property file for example project. Shipped with release 2.1";
      put '# It can be used instead of parameterizing %initSASUnit.';
      put "# Lines starting with '#' are treated as comments";
      put "! This is also a comment";
      put ;
      put "######################################################";
      put "### Starting with properties for the current project";
      put "######################################################";
      put "### Name of the project";
      put "ProjectName=" tsu_project;
      put ;
      put "### Root directory of the project";
      put "ProjectRoot=" tsu_root;
      put ;
      put "### Target directory for the SASUnit test database";
      put "### also known as test repository";
      put "DocumentationRoot=" tsu_target;
      put ;
      put "### Autocall paths of the project";
      do i=0 to 29;
         _i = put (i, z2.);
         put "AutocallPath"  _i +(-1) "=" autocallpaths[i+1];
      end;
      put "### Paths pointing to folders.";
      put "### Folder containing test data";
      put "TestData=" tsu_testdata;
      put ;
      put "### Folder containing refrence data";
      put "ReferenceData=" tsu_refdata;
      put ;
      put "### Folder containing specification documents";
      put "SpecificationFolder=" tsu_doc;
      put ;
      put "######################################################";
      put "### Properties for configuring SASUnit";
      put "######################################################";
      put "### Root path of SASUnit";
      put "### SASUnit Macros will be found under [SASUnitRoot]/saspgm/sasunit";
      put "SASUnitRoot=" tsu_sasunitroot;
      put ;
      put "### Special config for SASUnit. Files will be used when spawning new sessions per scenario";
      put "### Config file";
      put "SASUnitConfig=" tsu_autoexec;
      put ;
      put "### Autoexec file";
      put "SASUnitAutoexec=" tsu_sascfg;
      put ;
      put "### Specify if testcoverage should be used";
      put "Testcoverage=" tsu_testcoverage;
      put ;
      put "### Specify if output should be verbose";
      put "Verbose=" tsu_verbose;
      put ;
      put "### Specify if creoss reference should be used for repoting and triggereing scenarios";
      put "CrossReference=" tsu_crossref;
      put ;
      put "### Specify if SASunit macros should be included in cross reference";
      put "CrossReferenceSASUnit=" tsu_crossrefsasunit;
      put ;
      put "### Specify which language should be used for test documentation";
      put "SASUnitLanguage=" tsu_language;
   run;

%GOTO exit;

%errexit:
   PROC DATASETS NOWARN NOLIST LIB=work;
      DELETE tsu_input;
   QUIT;

%exit:
   PROC DATASETS NOWARN NOLIST LIB=work;
      DELETE tsu_input
             ;
   QUIT;
%mend createpropertiesfile;
/** \endcond */
