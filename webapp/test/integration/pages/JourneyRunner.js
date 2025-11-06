sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project2/test/integration/pages/ZC_GROCERY_EVIList",
	"project2/test/integration/pages/ZC_GROCERY_EVIObjectPage"
], function (JourneyRunner, ZC_GROCERY_EVIList, ZC_GROCERY_EVIObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project2') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_GROCERY_EVIList: ZC_GROCERY_EVIList,
			onTheZC_GROCERY_EVIObjectPage: ZC_GROCERY_EVIObjectPage
        },
        async: true
    });

    return runner;
});

