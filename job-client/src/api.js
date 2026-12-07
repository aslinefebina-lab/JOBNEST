const BASE='http://localhost/job-api';
export const token=()=>localStorage.getItem('jobnest_token');
export async function api(path,{method='GET',data,form}={}){
 const headers={}; if(token())headers.Authorization=`Bearer ${token()}`;
 if(data){headers['Content-Type']='application/json'}
 const res=await fetch(`${BASE}/${path}`,{method,headers,body:form||(data?JSON.stringify(data):undefined)});
 const raw=await res.text(); let result={};try{result=raw?JSON.parse(raw):{}}catch{result={error:raw||'Server error'}}
 if(!res.ok)throw new Error(result.error||'Request failed');return result;
}
