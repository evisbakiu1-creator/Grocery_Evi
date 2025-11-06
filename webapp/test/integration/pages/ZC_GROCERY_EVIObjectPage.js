sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'project2',
            componentId: 'ZC_GROCERY_EVIObjectPage',
            contextPath: '/ZC_GROCERY_EVI'
        },
        CustomPageDefinitions
    );
});