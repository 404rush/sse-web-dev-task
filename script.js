// This program makes a resume from a form.
// The preview changes when the user types.
// The data is saved in LocalStorage, so a refresh does not delete it.

const storage_key="resume_studio_saved";

// These are the ids of the simple fields in the form.
const personal_ids=["fullName","jobTitle","email","phone","location","website","summary","skills"];

// Each name below is the class of one field in a card.
const education_fields=["degree","school","date","details"];
const project_fields=["name","description","link"];
const experience_fields=["role","company","date","description"];

// This is the HTML inside each card.
const education_card_html=`
    <label>Degree or qualification
        <input type="text" class="degree" placeholder="BSc Computer Science">
    </label>
    <label>School
        <input type="text" class="school" placeholder="University name">
    </label>
    <label>Year
        <input type="text" class="date" placeholder="2023 - 2026">
    </label>
    <label>Details (optional)
        <textarea class="details" rows="2"></textarea>
    </label>`;

const project_card_html=`
    <label>Project name
        <input type="text" class="name" placeholder="Portfolio website">
    </label>
    <label>Description
        <textarea class="description" rows="3" placeholder="What did you make? Which tools did you use?"></textarea>
    </label>
    <label>Link (optional)
        <input type="text" class="link" placeholder="https://...">
    </label>`;

const experience_card_html=`
    <label>Job title
        <input type="text" class="role" placeholder="Intern">
    </label>
    <label>Company
        <input type="text" class="company" placeholder="Company name">
    </label>
    <label>Duration
        <input type="text" class="date" placeholder="June 2025 - August 2025">
    </label>
    <label>Description
        <textarea class="description" rows="3"></textarea>
    </label>`;

// These lines get the elements from the page.
const resume_form=document.querySelector("#resumeForm");
const resume_preview=document.querySelector("#resumePreview");
const saved_message=document.querySelector("#savedMessage");
const template_select=document.querySelector("#templateSelect");
const accent_input=document.querySelector("#accentColor");
const font_select=document.querySelector("#fontSelect");


// This function makes one element and puts text in it.
// textContent is used, so the user cannot add HTML by mistake.
function make_element(tag_name,class_name,text){
    const element=document.createElement(tag_name);
    element.className=class_name;
    element.textContent=text;
    return element;
}


// This function joins two texts with " | ".
// If one text is empty, it gives only the other text.
function join_two(first_text,second_text){
    if(first_text!=="" && second_text!==""){
        return first_text+" | "+second_text;
    }
    return first_text+second_text;
}


// This function makes a section with a heading.
function make_section(heading_text){
    const section=make_element("section","resume-block","");
    section.appendChild(make_element("h2","",heading_text));
    return section;
}


// This function makes one resume item.
// It adds a part only when the text is not empty.
function make_item(title,meta,description){
    const item=make_element("div","resume-item","");
    if(title!==""){
        item.appendChild(make_element("h3","",title));
    }
    if(meta!==""){
        item.appendChild(make_element("p","item-meta",meta));
    }
    if(description!==""){
        item.appendChild(make_element("p","",description));
    }
    return item;
}


// This function adds a card to a list in the form.
// saved_values is used only when the page loads saved data.
function add_card(list_id,card_html,field_names,saved_values){
    const card=document.createElement("div");
    card.className="entry-card";
    card.innerHTML=card_html;

    const remove_button=document.createElement("button");
    remove_button.type="button";
    remove_button.className="remove-button";
    remove_button.textContent="Remove";
    card.appendChild(remove_button);

    // The Remove button deletes its card.
    remove_button.addEventListener("click",function(){
        card.remove();
        update_preview();
    });

    // Put the saved text in the fields.
    if(saved_values!==undefined){
        for(let i=0;i<field_names.length;i=i+1){
            card.querySelector("."+field_names[i]).value=saved_values[field_names[i]];
        }
    }

    document.querySelector("#"+list_id).appendChild(card);
}


// This function reads all the cards in a list.
// It gives an array. Each item in the array is one card.
function read_cards(list_id,field_names){
    const cards=document.querySelectorAll("#"+list_id+" .entry-card");
    const all_entries=[];

    for(let i=0;i<cards.length;i=i+1){
        const entry={};
        for(let j=0;j<field_names.length;j=j+1){
            const name=field_names[j];
            entry[name]=cards[i].querySelector("."+name).value.trim();
        }
        all_entries.push(entry);
    }

    return all_entries;
}


// This function reads the form, builds the resume and saves the data.
// It runs each time the user changes something.
function update_preview(){

    // Step 1: read the form.
    const data={};
    for(let i=0;i<personal_ids.length;i=i+1){
        data[personal_ids[i]]=document.querySelector("#"+personal_ids[i]).value.trim();
    }
    data.education=read_cards("educationList",education_fields);
    data.projects=read_cards("projectList",project_fields);
    data.experience=read_cards("experienceList",experience_fields);
    data.template=template_select.value;
    data.accent=accent_input.value;
    data.font=font_select.value;

    // Step 2: set the template, the colour and the font.
    resume_preview.className="resume-paper "+data.template;
    resume_preview.style.fontFamily=data.font;
    resume_preview.style.setProperty("--accent",data.accent);
    resume_preview.innerHTML="";

    // Step 3: build the header.
    const header=make_element("header","resume-header","");

    let name_text=data.fullName;
    if(name_text===""){
        name_text="Your Name";
    }
    header.appendChild(make_element("h1","",name_text));

    let title_text=data.jobTitle;
    if(title_text===""){
        title_text="Your professional title";
    }
    header.appendChild(make_element("p","preview-job-title",title_text));

    // Put the contact details that are not empty in one line.
    const contact_all=[data.email,data.phone,data.location,data.website];
    const contact_used=[];
    for(let i=0;i<contact_all.length;i=i+1){
        if(contact_all[i]!==""){
            contact_used.push(contact_all[i]);
        }
    }
    header.appendChild(make_element("div","contact-line",contact_used.join(" | ")));
    resume_preview.appendChild(header);

    // Step 4: build the sections. Empty sections are not shown.
    const content=make_element("div","","");

    if(data.summary!==""){
        const profile_section=make_section("Profile");
        profile_section.appendChild(make_element("p","",data.summary));
        content.appendChild(profile_section);
    }

    // Education
    const education_section=make_section("Education");
    for(let i=0;i<data.education.length;i=i+1){
        const entry=data.education[i];
        const item=make_item(entry.degree,join_two(entry.school,entry.date),entry.details);
        if(item.children.length>0){
            education_section.appendChild(item);
        }
    }
    if(education_section.children.length>1){
        content.appendChild(education_section);
    }

    // Skills. The text is split at each comma.
    const skill_pieces=data.skills.split(",");
    const skill_list=make_element("div","skill-list","");
    for(let i=0;i<skill_pieces.length;i=i+1){
        if(skill_pieces[i].trim()!==""){
            skill_list.appendChild(make_element("span","skill-tag",skill_pieces[i].trim()));
        }
    }
    if(skill_list.children.length>0){
        const skills_section=make_section("Skills");
        skills_section.appendChild(skill_list);
        content.appendChild(skills_section);
    }

    // Projects
    const project_section=make_section("Projects");
    for(let i=0;i<data.projects.length;i=i+1){
        const entry=data.projects[i];
        const item=make_item(entry.name,entry.link,entry.description);
        if(item.children.length>0){
            project_section.appendChild(item);
        }
    }
    if(project_section.children.length>1){
        content.appendChild(project_section);
    }

    // Experience
    const experience_section=make_section("Experience");
    for(let i=0;i<data.experience.length;i=i+1){
        const entry=data.experience[i];
        const item=make_item(entry.role,join_two(entry.company,entry.date),entry.description);
        if(item.children.length>0){
            experience_section.appendChild(item);
        }
    }
    if(experience_section.children.length>1){
        content.appendChild(experience_section);
    }

    // If the form is empty, show a help text.
    if(content.children.length===0){
        const empty_section=make_section("Profile");
        empty_section.appendChild(make_element("p","empty-preview","Your professional summary will show here."));
        content.appendChild(empty_section);
    }

    resume_preview.appendChild(content);

    // Step 5: save the data in LocalStorage.
    localStorage.setItem(storage_key,JSON.stringify(data));
    saved_message.textContent="All changes saved";
}


// This function puts the saved data back in the form.
// If there is no saved data, it adds one empty card to each list.
function load_data(){
    const saved_text=localStorage.getItem(storage_key);

    if(saved_text===null){
        add_card("educationList",education_card_html,education_fields);
        add_card("projectList",project_card_html,project_fields);
        add_card("experienceList",experience_card_html,experience_fields);
        return;
    }

    const data=JSON.parse(saved_text);

    for(let i=0;i<personal_ids.length;i=i+1){
        document.querySelector("#"+personal_ids[i]).value=data[personal_ids[i]];
    }
    template_select.value=data.template;
    accent_input.value=data.accent;
    font_select.value=data.font;

    for(let i=0;i<data.education.length;i=i+1){
        add_card("educationList",education_card_html,education_fields,data.education[i]);
    }
    for(let i=0;i<data.projects.length;i=i+1){
        add_card("projectList",project_card_html,project_fields,data.projects[i]);
    }
    for(let i=0;i<data.experience.length;i=i+1){
        add_card("experienceList",experience_card_html,experience_fields,data.experience[i]);
    }
}


// ----- Events -----

// The input event goes up from each field to the form.
// One listener on the form handles all the fields.
resume_form.addEventListener("input",update_preview);

// Do not let Enter reload the page.
resume_form.addEventListener("submit",function(event){
    event.preventDefault();
});

// The three "Add" buttons.
document.querySelector("#addEducation").addEventListener("click",function(){
    add_card("educationList",education_card_html,education_fields);
    update_preview();
});

document.querySelector("#addProject").addEventListener("click",function(){
    add_card("projectList",project_card_html,project_fields);
    update_preview();
});

document.querySelector("#addExperience").addEventListener("click",function(){
    add_card("experienceList",experience_card_html,experience_fields);
    update_preview();
});

// The Download button opens the print window.
// The print CSS hides everything except the resume.
document.querySelector("#downloadButton").addEventListener("click",function(){
    window.print();
});

// ----- Start -----
load_data();
update_preview();
