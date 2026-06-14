import type { INodeProperties } from 'n8n-workflow';

export const apiCallsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					]
				}
			},
			"options": [
				{
					"name": "GET Records Format",
					"value": "GET Records Format",
					"action": "Run queries against DigitalNZ metadata search service.",
					"description": "This is the main search endpoint allowing queries against the records database.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/records.{{$parameter[\"format\"]}}"
						}
					}
				},
				{
					"name": "GET Records",
					"value": "GET Records",
					"action": "View metadata associated with a single record.",
					"description": "If you know its `record_id` you can use this endpoint to view all metadata associated with that specific record.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/records/{{$parameter[\"record_id\"]}}.{{$parameter[\"format\"]}}"
						}
					}
				},
				{
					"name": "GET Records More Like This Format",
					"value": "GET Records More Like This Format",
					"action": "The \"More Like This\" call returns similar records to the specified ID.\n",
					"description": "This feature returns a set of search results that are similar (ie have similar metadata) to a specific record.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/records/{{$parameter[\"record_id\"]}}/more_like_this.{{$parameter[\"format\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /records.{format}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"required": true,
			"description": "Note - There is a small difference with some field names in the response between JSON and XML.  \nWhen a field name has more than one word, JSON format will separate the words with an underscore, eg. \"content_partner\", whereas XML uses a hyphenated naming convention, eg. \"content-partner\".\n",
			"default": "json",
			"type": "options",
			"options": [
				{
					"name": "JSON",
					"value": "json"
				},
				{
					"name": "XML",
					"value": "xml"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "Authentication Token",
			"name": "Authentication-Token",
			"description": "The DigitalNZ API no longer requires a key to access public content. However, if you plan on using the API regularly, expect to be a high volume consumer or are planning on creating an application, we encourage you to use an API key so that we can:\n- provide targeted help and support\n- increase your query throughput (by negotiation)\n- notify you directly of changes to the API\n- gather usage metrics to help improve the service  \n\nAPI requests that do not pass a valid API key/token are treated as unauthenticated. A maximum rate limit applies across all unauthenticated requests. This rate limit is in place to protect the service from overuse, resulting in unsustainable costs, or potential attack.\n\n**Getting an API key**  \n[Create a DigitalNZ account](https://digitalnz.org/sign_up), log in and select \"[my API key](https://digitalnz.org/api_keys/edit)\" from your username drop-down menu (on the right hand side)'. The key is a long string of jumbled letters and numbers (hash) that is unique to you. You are required to keep the key secret. (Refer to the [Developer API Terms of Use](https://digitalnz.org/about/terms-of-use/developer-api-terms-of-use) for more information).\n\n**Using an API key**  \nWhen you make a call to the API you'll need to pass the key in a custom HTTP header: ‘Authentication-Token’.\nFor example, a query using the ‘curl’ command might look like the following (where ‘{YOUR_API_KEY}’ is replaced with a valid API key):\n\n`curl -H \"Authentication-Token:{YOUR_API_KEY}\" http://api.digitalnz.org/v3/records.json?text=kiwi`\n",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Authentication-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "Text",
			"name": "text",
			"description": "This field enables queries based on one or more search terms and provides the functionality of the main search box on [digitalnz.org](https://digitalnz.org). Search terms can be combined with boolean operators (AND, OR).  \nA minus sign excludes certain terms, eg. \"-horse\".  \nAn asterisk (\\*) acts as a wildcard, eg. \"ted*\".  \nMultiple search terms are combined with an AND by default.  \nExamples: `\"moustache\"`, `\"Wanganui OR Whanganui\"`,  `\"-paperspast\"`, `\"ted*\"`\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "text",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Category",
			"name": "and%5Bcategory%5D%5B%5D",
			"description": "These are the same categories that are used across the tabs in [digitalnz.org](https://digitalnz.org/records?text=&tab=Videos)",
			"default": "Newspapers",
			"type": "options",
			"options": [
				{
					"name": "Newspapers",
					"value": "Newspapers"
				},
				{
					"name": "Images",
					"value": "Images"
				},
				{
					"name": "Books",
					"value": "Books"
				},
				{
					"name": "Articles",
					"value": "Articles"
				},
				{
					"name": "Journals",
					"value": "Journals"
				},
				{
					"name": "Archives",
					"value": "Archives"
				},
				{
					"name": "Audio",
					"value": "Audio"
				},
				{
					"name": "Other",
					"value": "Other"
				},
				{
					"name": "Manuscripts",
					"value": "Manuscripts"
				},
				{
					"name": "Reference Sources",
					"value": "Reference sources"
				},
				{
					"name": "Research Papers",
					"value": "Research papers"
				},
				{
					"name": "Videos",
					"value": "Videos"
				},
				{
					"name": "Music Score",
					"value": "Music Score"
				},
				{
					"name": "Groups",
					"value": "Groups"
				},
				{
					"name": "Data",
					"value": "Data"
				},
				{
					"name": "Websites",
					"value": "Websites"
				},
				{
					"name": "Sets",
					"value": "Sets"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "and[category][]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Content Partner",
			"name": "and%5Bcontent_partner%5D%5B%5D",
			"description": "Allows filtering for records from a particular Content Partner.  \nExamples: `\"Ministry for Culture and Heritage\"` `\"Trove\"` `\"V.C. Browne & Son\"`\n  \n*Tip* - To see a list of Content Partners available for filtering use the *facets* parameter, eg. *\"&facets=content_partner\"*.  \n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "and[content_partner][]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Primary Collection",
			"name": "and%5Bprimary_collection%5D%5B%5D",
			"description": "Allows filtering for records from a particular *primary_collection*.  \nExamples: `\"Puke Ariki\"` `\"NZHistory\"` `\"TAPUHI\"`  \n  \n*Tip* - To see a list of Primary_Collections available for filtering use the *facets* parameter, eg. *\"&facets=primary_collection\"*.   \n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "and[primary_collection][]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Collection",
			"name": "and%5Bcollection%5D%5B%5D",
			"description": "Allows filtering for records from a particular Collection. Collections can be thought of as sub-collections or groupings under Primary_Collections.  \nExamples: `\"Music 101\"` `\"Mollusks\"` `\"Wairarapa Daily Times\"`\n  \n*Tip* - To see a list of Collections available for filtering use the *facets* parameter, eg. *\"&facets=collection\"*. \n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "and[collection][]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Usage",
			"name": "and%5Busage%5D%5B%5D",
			"default": "Share",
			"type": "options",
			"options": [
				{
					"name": "Share",
					"value": "Share"
				},
				{
					"name": "Modify",
					"value": "Modify"
				},
				{
					"name": "Use Commercially",
					"value": "Use commercially"
				},
				{
					"name": "All Rights Reserved",
					"value": "All rights reserved"
				},
				{
					"name": "Unknown",
					"value": "Unknown"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "and[usage][]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Subject",
			"name": "and%5Bsubject%5D%5B%5D",
			"description": "Examples: `\"Cats\"` `\"Weddings\"` `\"climb*\"`\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "and[subject][]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Dc Type",
			"name": "and%5Bdc_type%5D%5B%5D",
			"description": "Examples: `\"Conference item\"` `\"Magazines\"`\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "and[dc_type][]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Format",
			"name": "and%5Bformat%5D%5B%5D",
			"description": "Examples: `\"Photolithographs\"` `\"Glass*\"`\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "and[format][]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Placename",
			"name": "and%5Bplacename%5D%5B%5D",
			"description": "This field can be used for text-based location search. For a more advanced coordinate-based search, see the \"geo_bbox\" field below.  \nExamples: `\"Scott Base\"` `\"Wainuiomata\"` `\"castle*\"`\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "and[placename][]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Creator",
			"name": "and%5Bcreator%5D%5B%5D",
			"description": "Examples: `\"Revelle Jackson\"` `\"Nicholas Chevalier\"` `\"Rita Angus\"`\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "and[creator][]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Title",
			"name": "and%5Btitle%5D%5B%5D",
			"description": "Examples: `\"Pukeko\"` `\"Club\"` `\"Break*\"`\"\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "and[title][]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Date",
			"name": "and%5Bdate%5D",
			"description": "This field can be useful for querying and sorting (see the 'sort' param further down). But it should be noted that, as with some other fields, **not all records have date metadata associated**. There is good coverage of date metadata within certain collections, but there are plenty with no date information at all. So, if you query for records from a specific date you may get some matching results, but might also be missing other potentially relevant records that don't have date metadata available.  \nExample: `\"1970-12-25\"`\n\n*Tip* - There is a related (but not searchable) field that is returned on each record (where available), that often has a more human readable version of the date information, called 'display_date'.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "and[date]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Year",
			"name": "and%5Byear%5D",
			"description": "This field allows searching specifically by year. The metadata is derived from the same date information that is searchable and returned in the date field. It is possible to search across a range using syntax the following syntax `[{start year} TO {end year}]`.  \nExample: `\"1893\"` `\"[1982 TO 1987]\"`\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "and[year]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Decade",
			"name": "and%5Bdecade%5D",
			"description": "This field allows searching specifically by decade. The metadata is derived from the same date information that is searchable and returned in the date field.  \nExample: `\"1850\"` `\"1990\"`\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "and[decade]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Century",
			"name": "and%5Bcentury%5D",
			"description": "This field allows searching specifically by century. The metadata is derived from the same date information that is searchable and returned in the date field.  \nExample: `\"1900\"` `\"2000\"`\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "and[century]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "Without Filter Field",
			"name": "without%5B%7Bfilter_field%7D%5D",
			"description": "All of the above `and[___][]` filters in this document are also able to be used with this syntax to exclude specific matches. For example to exclude Papers Past content `&without[primary_collection]=Papers+Past`\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "without[{filter_field}]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Or Filter Field",
			"name": "and%5Bor%5D%5B%7Bfilter_field%7D%5D%5B%5D",
			"description": "All of the above `and[___][]` filters in this document are also able to be used with the `and[or][___][]` syntax to allow multi-select *OR* queries within one field.  \nBasic example: \n- To filter your results to only those with a category or Audio or Videos:   \n`&and[or][category][]=Audio&and[or][category][]=Videos` \n  \nIn order to combine *OR* filters across multiple fields the syntax needs to be nested as follows  \nNested examples: \n - To search for *(year is 2014 OR 2015) AND (primary_collection is TAPUHI OR Public Address)*  \n `&and[or][year][]=2015&and[or][year][]=2014&and[and][or][primary_collection][]=TAPUHI&and[and][or][primary_collection][]=Public+Address`  \n - To search for *(category is Images OR Video) AND (subject is cat OR cats)*  \n `&and[or][category][]=Images&and[or][category][]=Videos&and[and][or][subject][]=cat&and[and][or][subject][]=cats`  \n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "and[or][{filter_field}][]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Is Commercial Use",
			"name": "and%5Bis_commercial_use%5D",
			"description": "Some DigitalNZ partners offer their metadata for use in commercial applications. This content can be identified through the *is_commercial_use* flag. Only API results where the *is_commercial_use* field set to True can be used for commercial purposes. Check out the [terms of use](https://digitalnz.org/about/terms-of-use/developer-api-terms-of-use#commercial_use_terms) for more information.\n",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "and[is_commercial_use]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Has Large Thumbnail URL",
			"name": "and%5Bhas_large_thumbnail_url%5D",
			"description": "Filters results to only those records that have an image available in the *large_thumbnail_url* field.  \n**Note:** There is an issue with this field where, in order to get results, it needs to be specified with \"Y\" or not specified at all.\n",
			"default": "Y",
			"type": "options",
			"options": [
				{
					"name": "Y",
					"value": "Y"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "and[has_large_thumbnail_url]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "And Has Lat Lng",
			"name": "and%5Bhas_lat_lng%5D",
			"description": "Filters results to only those records that have latitude and longitude coordinates present in the metadata.\n  \n*Tip* - To see the location metadata you'll need to specifically request that field using the *fields* parameter - *\"&fields=verbose,locations\"*  as it is not part of the default, or verbose field sets.\n",
			"default": true,
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": true
				},
				{
					"name": "False",
					"value": false
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "and[has_lat_lng]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "Geo Bbox",
			"name": "geo_bbox",
			"description": "A geographic bounding box scoping a search to a geographic region. Order of latitude-longitude coordinates is north, west, south, east.   For example, filtering the Wellington region would be *\"&geo_bbox=-41,174,-42,175\"*\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "geo_bbox",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Comma-separated whitelist of fields to be returned. The syntax *\"&fields=verbose\"* can be used to return the bulk of the fields, or you can customise which fields you are interested in, eg. *\"&fields=id,title,subject,collection,landing_url,locations\"*.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "Used to control the order of the results in conjunction with the *direction* field.\n  - *syndication_date* - is the creation date of the record within DigitalNZ, ie. when DigitalNZ first harvested the record.\n  - *date* - is the date metadata (if present) associated with the record.  \n    \nTo sort the search results with newest records at the top use: \"&sort=syndication_date&direction=desc\"\n",
			"default": "syndication_date",
			"type": "options",
			"options": [
				{
					"name": "Syndication Date",
					"value": "syndication_date"
				},
				{
					"name": "Date",
					"value": "date"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "sort",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "Direction",
			"name": "direction",
			"description": "Used in conjunction with *sort* to order the results\n - *asc* - Ascending, oldest first.\n - *desc* - Descending, newest first.\n",
			"default": "asc",
			"type": "options",
			"options": [
				{
					"name": "Asc",
					"value": "asc"
				},
				{
					"name": "Desc",
					"value": "desc"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "direction",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Specify which page of results to return.",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "per_page",
			"description": "The number of records to return per page of search results.",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "per_page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "Facets",
			"name": "facets",
			"description": "Shows a breakdown of record counts for the specified facets based on the current result set. In the [DigitalNZ search interface](https://digitalnz.org/records) these facets are used to list the values filterable for each field. A comma-separated list will return multiple facets in one call.\n",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "facets",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "Facets Page",
			"name": "facets_page",
			"description": "This value specifies which page of facet results to return. Allowing pagination through large lists of facet values.",
			"default": null,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "facets_page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "Facets Per Page",
			"name": "facets_per_page",
			"description": "The number of facets to return per page of facet results.",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "facets_per_page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "Exclude Filters From Facets",
			"name": "exclude_filters_from_facets",
			"description": "This field can be used when filtering into some facets, to maintain the context of the wider facet values. A common use case is to allow the results of a search to be filtered down into a specific category (eg Audio), while still showing the other possible filter options as facet counts (eg. Images, Audio, Video, etc). Setting this to 'true' will not effect the search results returned but will ignore all search filters (eg. \"and[category]=Audio\") when calculating the facet counts. \n",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "exclude_filters_from_facets",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyAuth (query: api_key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records Format"
					]
				}
			}
		},
		{
			"displayName": "GET /records/{record_id}.{format}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records"
					]
				}
			}
		},
		{
			"displayName": "Record ID",
			"name": "record_id",
			"required": true,
			"description": "Every record has a unique, persistent *record_id*.",
			"default": 189089,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"required": true,
			"description": "Note - There is a small difference with some field names in the response between JSON and XML.  \nWhen a field name has more than one word, JSON format will separate the words with an underscore, eg. \"content_partner\", whereas XML uses a hyphenated naming convention, eg. \"content-partner\".\n",
			"default": "json",
			"type": "options",
			"options": [
				{
					"name": "JSON",
					"value": "json"
				},
				{
					"name": "XML",
					"value": "xml"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records"
					]
				}
			}
		},
		{
			"displayName": "Authentication Token",
			"name": "Authentication-Token",
			"description": "The DigitalNZ API no longer requires a key to access public content. However, if you plan on using the API regularly, expect to be a high volume consumer or are planning on creating an application, we encourage you to use an API key so that we can:\n- provide targeted help and support\n- increase your query throughput (by negotiation)\n- notify you directly of changes to the API\n- gather usage metrics to help improve the service  \n\nAPI requests that do not pass a valid API key/token are treated as unauthenticated. A maximum rate limit applies across all unauthenticated requests. This rate limit is in place to protect the service from overuse, resulting in unsustainable costs, or potential attack.\n\n**Getting an API key**  \n[Create a DigitalNZ account](https://digitalnz.org/sign_up), log in and select \"[my API key](https://digitalnz.org/api_keys/edit)\" from your username drop-down menu (on the right hand side)'. The key is a long string of jumbled letters and numbers (hash) that is unique to you. You are required to keep the key secret. (Refer to the [Developer API Terms of Use](https://digitalnz.org/about/terms-of-use/developer-api-terms-of-use) for more information).\n\n**Using an API key**  \nWhen you make a call to the API you'll need to pass the key in a custom HTTP header: ‘Authentication-Token’.\nFor example, a query using the ‘curl’ command might look like the following (where ‘{YOUR_API_KEY}’ is replaced with a valid API key):\n\n`curl -H \"Authentication-Token:{YOUR_API_KEY}\" http://api.digitalnz.org/v3/records.json?text=kiwi`\n",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Authentication-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Comma-separated whitelist of fields to be returned. The syntax *\"&fields=verbose\"* can be used to return the bulk of the fields, or you can customise which fields you are interested in, eg. *\"&fields=id,title,subject,collection,landing_url,locations\"*.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyAuth (query: api_key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records"
					]
				}
			}
		},
		{
			"displayName": "GET /records/{record_id}/more_like_this.{format}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records More Like This Format"
					]
				}
			}
		},
		{
			"displayName": "Record ID",
			"name": "record_id",
			"required": true,
			"description": "Every record has a unique, persistent *record_id*.",
			"default": 35806021,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records More Like This Format"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"required": true,
			"description": "Note - There is a small difference with some field names in the response between JSON and XML.  \nWhen a field name has more than one word, JSON format will separate the words with an underscore, eg. \"content_partner\", whereas XML uses a hyphenated naming convention, eg. \"content-partner\".\n",
			"default": "json",
			"type": "options",
			"options": [
				{
					"name": "JSON",
					"value": "json"
				},
				{
					"name": "XML",
					"value": "xml"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records More Like This Format"
					]
				}
			}
		},
		{
			"displayName": "Authentication Token",
			"name": "Authentication-Token",
			"description": "The DigitalNZ API no longer requires a key to access public content. However, if you plan on using the API regularly, expect to be a high volume consumer or are planning on creating an application, we encourage you to use an API key so that we can:\n- provide targeted help and support\n- increase your query throughput (by negotiation)\n- notify you directly of changes to the API\n- gather usage metrics to help improve the service  \n\nAPI requests that do not pass a valid API key/token are treated as unauthenticated. A maximum rate limit applies across all unauthenticated requests. This rate limit is in place to protect the service from overuse, resulting in unsustainable costs, or potential attack.\n\n**Getting an API key**  \n[Create a DigitalNZ account](https://digitalnz.org/sign_up), log in and select \"[my API key](https://digitalnz.org/api_keys/edit)\" from your username drop-down menu (on the right hand side)'. The key is a long string of jumbled letters and numbers (hash) that is unique to you. You are required to keep the key secret. (Refer to the [Developer API Terms of Use](https://digitalnz.org/about/terms-of-use/developer-api-terms-of-use) for more information).\n\n**Using an API key**  \nWhen you make a call to the API you'll need to pass the key in a custom HTTP header: ‘Authentication-Token’.\nFor example, a query using the ‘curl’ command might look like the following (where ‘{YOUR_API_KEY}’ is replaced with a valid API key):\n\n`curl -H \"Authentication-Token:{YOUR_API_KEY}\" http://api.digitalnz.org/v3/records.json?text=kiwi`\n",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Authentication-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records More Like This Format"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Comma-separated whitelist of fields to be returned. The syntax *\"&fields=verbose\"* can be used to return the bulk of the fields, or you can customise which fields you are interested in, eg. *\"&fields=id,title,subject,collection,landing_url,locations\"*.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records More Like This Format"
					]
				}
			}
		},
		{
			"displayName": "Mlt Fields",
			"name": "mlt_fields",
			"description": "Comma-separated list of fields used to evaluate relatedness. Available fields to compare are *title* and *subject*, eg *&mlt_fields=title,subject* or *&mlt_fields=title*.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mlt_fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records More Like This Format"
					]
				}
			}
		},
		{
			"displayName": "Filtering",
			"name": "filtering",
			"description": "More Like This (MLT) queries can be filtered in the same ways as regular searches, using the same syntax outined in the GET /records call above. This enables things like scoping the related records to only return Images eg *&and[category]=Images*, or to only show related records from a specific content partner eg *&and[content_partner]=Puke+Ariki*.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filtering",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records More Like This Format"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyAuth (query: api_key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"API Calls"
					],
					"operation": [
						"GET Records More Like This Format"
					]
				}
			}
		},
];
