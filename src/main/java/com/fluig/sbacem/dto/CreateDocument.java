package com.fluig.sbacem.dto;

import java.util.List;

public class CreateDocument {
    private String description, parentId;
    private List<Attachments> attachments;
    public String getDescription() {
        return description;
    }
    public void setDescription(String description) {
        this.description = description;
    }
    public String getParentId() {
        return parentId;
    }
    public void setParentId(String parentId) {
        this.parentId = parentId;
    }
    public List<Attachments> getAttachments() {
        return attachments;
    }
    public void setAttachments(List<Attachments> attachments) {
        this.attachments = attachments;
    }
}
