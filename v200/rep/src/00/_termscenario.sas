/** \file
   \ingroup    SASUNIT_UTIL

   \brief      close the last test case at the end of a test scenario.

   \version    \$Revision: 537 $
   \author     \$Author: klandwich $
   \date       \$Date: 2017-10-09 12:20:09 +0200 (Mo, 09 Okt 2017) $
   
   \sa         For further information please refer to https://sourceforge.net/p/sasunit/wiki/User%27s%20Guide/
               Here you can find the SASUnit documentation, release notes and license information.
   \sa         \$HeadURL: https://svn.code.sf.net/p/sasunit/code/tags/v2.0/saspgm/sasunit/_termscenario.sas $
   \copyright  This file is part of SASUnit, the Unit testing framework for SAS(R) programs.
               For copyright information and terms of usage under the GPL license see included file readme.txt
               or https://sourceforge.net/p/sasunit/wiki/readme/.
			   
   \return
*/ /** \cond */ 


%MACRO _termScenario();

   %endScenario;
%MEND _termScenario;
/** \endcond */
