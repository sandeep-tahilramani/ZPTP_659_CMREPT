sap.ui.controller("com.zptp_659_cmreport.ext.controller.ListReportExt", {

	/*onClickActionZC_PTP_659_CM_RPTSet1: function (oEvent) {}*/
			onInit: function () { 
    this.getView().byId("listReport").setProperty("useExportToExcel", true) 
  }
});