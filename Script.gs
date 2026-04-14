function lastrevenuetobq() {
 var ThisFile=SpreadsheetApp.openById(guide_sheet);
 var clients_sheet=ThisFile.getSheetByName("vat");
 var vats=clients_sheet.getRange(1,1,clients_sheet.getLastRow(),clients_sheet.getLastColumn()).getValues(); 
 //Logger.log(vats);
 //return 0;

 var reports=GetAllReports();
 var clients_groups=GetClientsGroups();

 //Logger.log(reports);
  
 var projectId="company-reports";

 var query="INSERT INTO company-reports.tasks.revenue VALUES ";

 var res=[];

 //16 - май
 for(var i=reports.length-1; i<reports.length; i++)
 {
   var query2="";
   if(reports[i][1])
   {
     //Logger.log(reports[i][1]);
     var reportfile=SpreadsheetApp.openByUrl(reports[i][1]);
     var reportsheet=reportfile.getSheetByName("revenue");
     var revenue=reportsheet.getRange(2,1,reportsheet.getLastRow()-1, reportsheet.getLastColumn()).getValues();
     //var revenue=reportsheet.getRange(1,1,1, reportsheet.getLastColumn()).getValues();

     var month=reports[i][2]+"-"+reports[i][3]+"-01";
     //Logger.log(i);
     Logger.log(month);
     //Logger.log(revenue);

     for(var j=0;j<revenue.length;j++)
     {
      
       if(!revenue[j][2])
       {
         revenue[j][2]=0;
       }
      if(!revenue[j][3])
       {
         revenue[j][3]=0;
       }
       percent=0;
       if(i>=3 && revenue[j][5])
       {
         percent=revenue[j][5];
       }
       var name=revenue[j][0]+" "+revenue[j][1];
       var this_vat=0;
       //Logger.log(name);

       for(var k=0;k<vats.length;k++)
       {
         if(vats[k][0]==name)
         {
           this_vat=vats[k][3];
          // Logger.log(name+" "+this_vat);
         }
       }
       if(i>14)
       {
         this_vat=revenue[j][6];
       }
       var mgr="unknown";
       var spec="unknown";
       var ghead="unknown";
       if(i>=13)
       {
        mgr=revenue[j][8];
        spec=revenue[j][9];
        ghead=revenue[j][10];
       }
       if(!mgr)
       {
         mgr="Нет";
       }
       if(!spec)
       {
         spec="Нет";
       }
       if(!ghead)
       {
         ghead="Нет";
       }

       //res.push([month, revenue[j][0], revenue[j][1], revenue[j][2], revenue[j][3],  revenue[j][4], percent, this_vat, mgr, spec,ghead]);
       query2+=" ('"+month+"','"+revenue[j][0]+"','"+revenue[j][1]+"',"+revenue[j][2]+","+revenue[j][3]+",'"+revenue[j][4]+"',"+percent+","+this_vat+",'"+mgr+"','"+ spec+"','"+ghead+"')";
       if(j<revenue.length-1)
       {
         query2+=",";
       }


     }

   }
     query2=query+query2;
         var request = {
         query: query2,
         useLegacySql: false,
         writeDisposition: 'WRITE_TRUNCATE'
          };

         //Logger.log(query2);
         Logger.log(query2.substring(5585,5589))
         // Logger.log(query.substring(8000, 9000))
     var queryResults = BigQuery.Jobs.query(request, projectId);
     query2="";

 }

 Logger.log(res);
}