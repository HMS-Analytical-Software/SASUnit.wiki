var allGraphs = [
{ "id"     :  "assertexternal"
,   "called" :
{ "name": "assertexternal"
, "children": [
{ "name": "assertexternal_example_test"
},
{ "name": "comparison_test"
}
]
}
, "caller" :
{ "name": "assertexternal"
, "children": [
{ "name": "_adaptsasunitpathtoos"
},
{ "name": "_asserts"
, "children": [
{ "name": "_handleerror"
, "children": [
{ "name": "_issuedebugmessage"
},
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_issueasserterrormessage"
, "children": [
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_issueassertinfomessage"
, "children": [
{ "name": "_issueinfomessage"
}
]
},
{ "name": "_issueinfomessage"
}
]
},
{ "name": "_checkcallingsequence"
, "children": [
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_handleerror"
, "children": [
{ "name": "_issuedebugmessage"
},
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_xcmdwithpath"
, "children": [
{ "name": "_adaptsasunitpathtoos"
},
{ "name": "_issuedebugmessage"
},
{ "name": "_issueerrormessage"
},
{ "name": "_makesasunitpath"
}
]
},
{ "name": "endtestcall"
, "children": [
{ "name": "_delfile"
},
{ "name": "_issueerrormessage"
},
{ "name": "_issuetracemessage"
}
]
}
]
}
} // assertexternal
,
{ "id"     :  "assertImage"
,   "called" :
{ "name": "assertImage"
, "children": [
{ "name": "assertimage_example_test"
},
{ "name": "comparison_test"
}
]
}
, "caller" :
{ "name": "assertImage"
, "children": [
{ "name": "_asserts"
, "children": [
{ "name": "_handleerror"
, "children": [
{ "name": "_issuedebugmessage"
},
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_issueasserterrormessage"
, "children": [
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_issueassertinfomessage"
, "children": [
{ "name": "_issueinfomessage"
}
]
},
{ "name": "_issueinfomessage"
}
]
},
{ "name": "_checkcallingsequence"
, "children": [
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_copyfile"
, "children": [
{ "name": "_issueinfomessage"
}
]
},
{ "name": "_createtestsubfolder"
, "children": [
{ "name": "_gettestsubfolder"
, "children": [
{ "name": "_abspath"
},
{ "name": "_existdir"
},
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_issueerrormessage"
},
{ "name": "_mkdir"
, "children": [
{ "name": "_issuedebugmessage"
},
{ "name": "_issueerrormessage"
},
{ "name": "_issuetracemessage"
},
{ "name": "_makesasunitpath"
}
]
}
]
},
{ "name": "_getscenariotestid"
, "children": [
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_handleerror"
, "children": [
{ "name": "_issuedebugmessage"
},
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_xcmdwithpath"
, "children": [
{ "name": "_adaptsasunitpathtoos"
},
{ "name": "_issuedebugmessage"
},
{ "name": "_issueerrormessage"
},
{ "name": "_makesasunitpath"
}
]
},
{ "name": "endtestcall"
, "children": [
{ "name": "_delfile"
},
{ "name": "_issueerrormessage"
},
{ "name": "_issuetracemessage"
}
]
}
]
}
} // assertImage
,
{ "id"     :  "asserttext"
,   "called" :
{ "name": "asserttext"
, "children": [
{ "name": "asserttext_example_test"
},
{ "name": "comparison_test"
}
]
}
, "caller" :
{ "name": "asserttext"
, "children": [
{ "name": "_adaptsasunitpathtoos"
},
{ "name": "_asserts"
, "children": [
{ "name": "_handleerror"
, "children": [
{ "name": "_issuedebugmessage"
},
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_issueasserterrormessage"
, "children": [
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_issueassertinfomessage"
, "children": [
{ "name": "_issueinfomessage"
}
]
},
{ "name": "_issueinfomessage"
}
]
},
{ "name": "_checkcallingsequence"
, "children": [
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_copyfile"
, "children": [
{ "name": "_issueinfomessage"
}
]
},
{ "name": "_createtestsubfolder"
, "children": [
{ "name": "_gettestsubfolder"
, "children": [
{ "name": "_abspath"
},
{ "name": "_existdir"
},
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_issueerrormessage"
},
{ "name": "_mkdir"
, "children": [
{ "name": "_issuedebugmessage"
},
{ "name": "_issueerrormessage"
},
{ "name": "_issuetracemessage"
},
{ "name": "_makesasunitpath"
}
]
}
]
},
{ "name": "_getscenariotestid"
, "children": [
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_handleerror"
, "children": [
{ "name": "_issuedebugmessage"
},
{ "name": "_issueerrormessage"
}
]
},
{ "name": "_makesasunitpath"
},
{ "name": "_xcmdwithpath"
, "children": [
{ "name": "_adaptsasunitpathtoos"
},
{ "name": "_issuedebugmessage"
},
{ "name": "_issueerrormessage"
},
{ "name": "_makesasunitpath"
}
]
},
{ "name": "endtestcall"
, "children": [
{ "name": "_delfile"
},
{ "name": "_issueerrormessage"
},
{ "name": "_issuetracemessage"
}
]
}
]
}
} // asserttext
,
{ "id"     :  "basedatasets"
,   "called" :
{ "name": "basedatasets"
, "children": [
{ "name": "database_test"
}
]
}
, "caller" :
{ "name": "basedatasets"
}
} // basedatasets
,
{ "id"     :  "boxplot"
,   "called" :
{ "name": "boxplot"
, "children": [
{ "name": "boxplot_test"
}
]
}
, "caller" :
{ "name": "boxplot"
}
} // boxplot
,
{ "id"     :  "combineddataset"
,   "called" :
{ "name": "combineddataset"
, "children": [
{ "name": "database_test"
}
]
}
, "caller" :
{ "name": "combineddataset"
}
} // combineddataset
,
{ "id"     :  "comparison"
,   "called" :
{ "name": "comparison"
, "children": [
{ "name": "comparison_test"
}
]
}
, "caller" :
{ "name": "comparison"
}
} // comparison
,
{ "id"     :  "CrossReferenceTest1"
,   "called" :
{ "name": "CrossReferenceTest1"
, "children": [
{ "name": "crossreference_test"
}
]
}
, "caller" :
{ "name": "CrossReferenceTest1"
, "children": [
{ "name": "crossreferencetest2"
, "children": [
{ "name": "crossreferencetest3"
, "children": [
{ "name": "crossreferencetest4"
}
]
},
{ "name": "crossreferencetest4"
}
]
},
{ "name": "crossreferencetest4"
}
]
}
} // CrossReferenceTest1
,
{ "id"     :  "CrossReferenceTest2"
,   "called" :
{ "name": "CrossReferenceTest2"
, "children": [
{ "name": "crossreference_test"
},
{ "name": "crossreferencetest1"
, "children": [
{ "name": "crossreference_test"
}
]
}
]
}
, "caller" :
{ "name": "CrossReferenceTest2"
, "children": [
{ "name": "crossreferencetest3"
, "children": [
{ "name": "crossreferencetest4"
}
]
},
{ "name": "crossreferencetest4"
}
]
}
} // CrossReferenceTest2
,
{ "id"     :  "CrossReferenceTest3"
,   "called" :
{ "name": "CrossReferenceTest3"
, "children": [
{ "name": "crossreference_test"
},
{ "name": "crossreferencetest2"
, "children": [
{ "name": "crossreference_test"
},
{ "name": "crossreferencetest1"
, "children": [
{ "name": "crossreference_test"
}
]
}
]
}
]
}
, "caller" :
{ "name": "CrossReferenceTest3"
, "children": [
{ "name": "crossreferencetest4"
}
]
}
} // CrossReferenceTest3
,
{ "id"     :  "CrossReferenceTest4"
,   "called" :
{ "name": "CrossReferenceTest4"
, "children": [
{ "name": "crossreference_test"
},
{ "name": "crossreferencetest1"
, "children": [
{ "name": "crossreference_test"
}
]
},
{ "name": "crossreferencetest2"
, "children": [
{ "name": "crossreference_test"
},
{ "name": "crossreferencetest1"
, "children": [
{ "name": "crossreference_test"
}
]
}
]
},
{ "name": "crossreferencetest3"
, "children": [
{ "name": "crossreference_test"
},
{ "name": "crossreferencetest2"
, "children": [
{ "name": "crossreference_test"
},
{ "name": "crossreferencetest1"
, "children": [
{ "name": "crossreference_test"
}
]
}
]
}
]
}
]
}
, "caller" :
{ "name": "CrossReferenceTest4"
}
} // CrossReferenceTest4
,
{ "id"     :  "generate"
,   "called" :
{ "name": "generate"
, "children": [
{ "name": "generate_test"
}
]
}
, "caller" :
{ "name": "generate"
}
} // generate
,
{ "id"     :  "getvars"
,   "called" :
{ "name": "getvars"
, "children": [
{ "name": "getvars_test"
}
]
}
, "caller" :
{ "name": "getvars"
}
} // getvars
,
{ "id"     :  "nobs"
,   "called" :
{ "name": "nobs"
, "children": [
{ "name": "nobs_test"
}
]
}
, "caller" :
{ "name": "nobs"
}
} // nobs
,
{ "id"     :  "ProgramDocumentationDummy"
,   "called" :
{ "name": "ProgramDocumentationDummy"
}
, "caller" :
{ "name": "ProgramDocumentationDummy"
}
} // ProgramDocumentationDummy
,
{ "id"     :  "regression"
,   "called" :
{ "name": "regression"
, "children": [
{ "name": "regression_test"
}
]
}
, "caller" :
{ "name": "regression"
}
} // regression
];
