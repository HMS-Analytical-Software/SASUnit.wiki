var allGraphs = [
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
