function generateCertificate() {
   
    const name = document.getElementById('employeeName').value.trim();
    const position = document.getElementById('position').value.trim();
    const department = document.getElementById('department').value.trim();
    const dateHired = document.getElementById('dateHired').value;
    const dateResigned = document.getElementById('dateResigned').value;
    const hrManager = document.getElementById('hrManager').value.trim();
  
  
    if (!name || !position || !department || !dateHired || !hrManager) {
      alert('Please fill all required fields.');
      return;
      
    }
  
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const hiredDate = new Date(dateHired);
    const formattedHiredDate = hiredDate.toLocaleDateString(undefined, options);
  
    let formattedResignedDate = 'N/A';
    if (dateResigned) {
      const resignedDate = new Date(dateResigned);
      formattedResignedDate = resignedDate.toLocaleDateString(undefined, options);
    }

  
    document.getElementById('certEmployeName').textContent = name;
    document.getElementById('certEmployeeName').textContent = name;
    document.getElementById('certPosition').textContent = position;
    document.getElementById('certDepartment').textContent = department;
    document.getElementById('certDateHired').textContent = formattedHiredDate;
    document.getElementById('certDateResigned').textContent = formattedResignedDate;
    document.getElementById('certHRManager').textContent = hrManager;
    document.getElementById('certificate').style.display = 'block';


  }
    function Print(){
  prompt('Mana nag print dong!');
}