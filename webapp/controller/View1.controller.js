sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/FilterType",
    "sap/ui/model/json/JSONModel"   
], (Controller, Filter, FilterOperator, FilterType, JSONModel) => {

    "use strict";

    return Controller.extend("masterdetail.masterdetail.controller.View1", {
       
        // onListPress: function (oEvent) {
            
        //     var orderID = oEvent.getParameter("listItem").getBindingContext().getProperty("OrderID");
        //     var oFilter= new sap.ui.model.Filter("OrderID",sap.ui.model.FilterOperator.EQ, orderID);
        //     var oTable= this.byId("ordertable")
        //     oTable.getBinding("items").filter([oFilter],sap.ui.model.FilterType.Application);
        //     this.byId("splitApp").to(this.byId("orderDetail"));
              
        //   }

        onOrderSelect: function(oEvent) {
            const oSelectedItem = oEvent.getParameter("listItem") || oEvent.getSource();
            const sOrderID = oSelectedItem.getTitle();
          
            // Bind detail table to /Orders(OrderID)?$expand=Order_Details
            const sPath = `/Orders(${sOrderID})`;
          
            // Get the table control
            const oTable = this.byId("OrderDetailsTable");
          
            // Create a context for the selected order with expanded Order_Details
            this.getView().getModel().read(sPath, {
              urlParameters: {
                "$expand": "Order_Details"
              },
              success: function(oData) {
                // Bind the table items aggregation to the expanded Order_Details of this order
                oTable.bindItems({
                  path: `/Orders(${sOrderID})/Order_Details`,
                  template: new sap.m.ColumnListItem({
                    cells: [
                      new sap.m.Text({ text: "{OrderID}" }),
                      new sap.m.Text({ text: "{ProductID}" }),
                      new sap.m.Text({ text: "{UnitPrice}" }),
                      new sap.m.Text({ text: "{Quantity}" }),
                      new sap.m.Text({ text: "{Discount}" })
                    ]
                  })
                });
              },
             
            });
          }
          
        

 
          
        
     });
});
