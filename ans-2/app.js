var legalVariables = "LEGAL VERIABLE NAME: \nuserAge. \ntotal_count. \n_is_valid. \nmyVar1. \nuserName. \n \n ";
var illegalVariables = "ILLEGAL VERIABLE NAME: \n1stPlace (Cannot start with a number). \nuser-name (Cannot contain a hyphen or other special characters like !, #, %). \nfor (Cannot be a reserved keyword). \ntotal count (Cannot contain spaces). \nitem.price (Cannot contain a dot).";

alert(legalVariables + illegalVariables);